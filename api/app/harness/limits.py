import hmac
import logging
import sqlite3
from datetime import UTC, datetime
from ipaddress import ip_address, ip_network

from ..common.constants import LOGGER_NAME, StepName, WarningCode
from ..langgraph_flow.schemas import ChatReply
from ..llm_connect.cost import get_total_usd
from .constants import (
    DAY_FORMAT,
    IPV6_NETWORK_BITS,
    MONTH_FORMAT,
    RESERVED_USD,
    UNFINISHED_STEP_USD,
    USAGE_FAILURE_LOG,
)
from .errors import ChatRefusedError
from .schemas import Period, Visitor
from .settings import get_ip_salt, get_settings
from .usage_store import UsageStore, open_usage_store

logger = logging.getLogger(LOGGER_NAME)


def get_hash(value: str) -> str:
    return hmac.digest(get_ip_salt().encode(), value.encode(), "sha256").hex()


# The same text for the whole network of one IPv6 visitor. Raises ValueError for a wrong address.
def get_network(ip: str) -> str:
    address = ip_address(ip)

    if address.version == 4:
        return str(address)

    # An IPv4 address written as IPv6, such as ::ffff:192.0.2.1.
    if address.ipv4_mapped:
        return str(address.ipv4_mapped)

    return str(ip_network((address, IPV6_NETWORK_BITS), strict=False))


# Keeps only the hashes of what identifies the visitor.
def get_hashed_visitor(cookie_id: str, ip: str) -> Visitor:
    return Visitor(cookie_hash=get_hash(cookie_id), ip_hash=get_hash(get_network(ip)))


def get_current_period() -> Period:
    now = datetime.now(UTC)

    return Period(month=now.strftime(MONTH_FORMAT), day=now.strftime(DAY_FORMAT))


def get_requests_left(visitor: Visitor) -> int:
    with open_usage_store(is_read_only=True) as store:
        request_count = store.get_request_count(visitor, get_current_period().month)

    return max(get_settings().request_limit - request_count, 0)


# Whether one more request fits in the daily and the monthly spending limit.
def get_has_budget(store: UsageStore, period: Period) -> bool:
    settings = get_settings()

    has_month_budget = store.get_month_usd(period.month) + RESERVED_USD <= settings.monthly_cap_usd
    has_day_budget = store.get_day_usd(period.day) + RESERVED_USD <= settings.daily_cap_usd

    return has_month_budget and has_day_budget


def get_is_budget_reached() -> bool:
    with open_usage_store(is_read_only=True) as store:
        return not get_has_budget(store, get_current_period())


def check_limits(store: UsageStore, visitor: Visitor, period: Period) -> None:
    if store.get_request_count(visitor, period.month) >= get_settings().request_limit:
        raise ChatRefusedError(WarningCode.NO_REQUESTS_LEFT)

    if not get_has_budget(store, period):
        raise ChatRefusedError(WarningCode.BUDGET_REACHED)


# Counts the request before the model is called and holds the most it can cost. If the server
# stops in the middle, the request stays counted at this price.
def reserve_request(visitor: Visitor) -> int:
    period = get_current_period()

    try:
        with open_usage_store() as store:
            check_limits(store, visitor, period)

            return store.insert_request(visitor, period, RESERVED_USD)
    # Without the counters nobody gets an answer.
    except sqlite3.Error as error:
        logger.error(USAGE_FAILURE_LOG, type(error).__name__)
        raise ChatRefusedError(WarningCode.AI_UNAVAILABLE) from None


# Replaces the held price with the real one. If the visitor left, `reply` has only the finished
# steps, and `unfinished_step` is the step that was running. Returns whether the request stays
# counted.
def settle_request(request_id: int, reply: ChatReply, unfinished_step: StepName | None) -> bool:
    if reply.is_cost_unknown:
        return True

    usd = get_total_usd(reply.cost_steps) + UNFINISHED_STEP_USD.get(unfinished_step, 0)

    try:
        with open_usage_store() as store:
            if usd:
                store.update_request_usd(request_id, usd)
            # No model saw the message: Anthropic rejected the first call or it never started.
            else:
                store.delete_request(request_id)
    # The request stays counted at the held price.
    except sqlite3.Error as error:
        logger.error(USAGE_FAILURE_LOG, type(error).__name__)

        return True

    return usd > 0
