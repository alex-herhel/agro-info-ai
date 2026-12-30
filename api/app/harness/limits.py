import hmac
import logging
import sqlite3
from datetime import UTC, datetime
from ipaddress import ip_address, ip_network

from ..common.constants import LOGGER_NAME, WarningCode
from .constants import IPV6_NETWORK_BITS, MONTH_FORMAT, RESERVED_USD, USAGE_FAILURE_LOG
from .cost import get_total_usd
from .errors import ChatRefusedError
from .schemas import Reply, Visitor
from .settings import get_ip_salt, get_monthly_cap_usd, get_request_limit
from .usage_store import UsageStore, open_usage_store

logger = logging.getLogger(LOGGER_NAME)


def get_hash(value: str) -> str:
    return hmac.digest(get_ip_salt().encode(), value.encode(), "sha256").hex()


# The same text for all addresses that one IPv6 visitor can switch between.
def get_network(ip: str) -> str:
    address = ip_address(ip)

    if address.version == 4:
        return str(address)

    # An IPv4 address written as IPv6, such as ::ffff:192.0.2.1.
    if address.ipv4_mapped:
        return str(address.ipv4_mapped)

    return str(ip_network((address, IPV6_NETWORK_BITS), strict=False))


def get_visitor(cookie_id: str, ip: str) -> Visitor:
    return Visitor(cookie_hash=get_hash(cookie_id), ip_hash=get_hash(get_network(ip)))


def get_requests_left(visitor: Visitor) -> int:
    with open_usage_store() as store:
        return max(get_request_limit() - store.get_request_count(visitor), 0)


def check_limits(store: UsageStore, visitor: Visitor, month: str) -> None:
    if store.get_request_count(visitor) >= get_request_limit():
        raise ChatRefusedError(WarningCode.NO_REQUESTS_LEFT)

    is_in_budget = store.get_month_usd(month) + RESERVED_USD <= get_monthly_cap_usd()

    if not is_in_budget:
        raise ChatRefusedError(WarningCode.BUDGET_REACHED)


# Counts the request before the model is called and holds the most it can cost. If the server
# stops or the visitor leaves in the middle, the request stays counted at this price.
def reserve_request(visitor: Visitor) -> int:
    month = datetime.now(UTC).strftime(MONTH_FORMAT)

    try:
        with open_usage_store() as store:
            check_limits(store, visitor, month)

            return store.insert_request(visitor, month, RESERVED_USD)
    # Without the counters nobody gets an answer.
    except sqlite3.Error as error:
        logger.error(USAGE_FAILURE_LOG, type(error).__name__)
        raise ChatRefusedError(WarningCode.AI_UNAVAILABLE) from None


# Replaces the held price with the real one.
def settle_request(request_id: int, reply: Reply) -> None:
    if reply.is_cost_unknown:
        return

    try:
        with open_usage_store() as store:
            if reply.cost_steps:
                store.update_request_usd(request_id, get_total_usd(reply.cost_steps))
            # Anthropic rejected the first call: no model saw the message, so it does not count.
            else:
                store.delete_request(request_id)
    # The request stays counted at the held price.
    except sqlite3.Error as error:
        logger.error(USAGE_FAILURE_LOG, type(error).__name__)
