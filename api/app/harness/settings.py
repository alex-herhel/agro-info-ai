import logging
import os
from functools import cache
from ipaddress import ip_network
from math import isfinite

from ..common.constants import LOGGER_NAME, WarningCode
from .constants import (
    DAILY_CAP_VARIABLE,
    DEFAULT_DAILY_CAP_USD,
    DEFAULT_MONTHLY_CAP_USD,
    DEFAULT_REQUEST_LIMIT,
    DEFAULT_USAGE_FILE,
    DOCS_VARIABLE,
    IP_SALT_VARIABLE,
    KEY_VARIABLE,
    MONTHLY_CAP_VARIABLE,
    NOT_CONFIGURED_LOG,
    NUMBER_ERROR,
    PROXIES_ERROR,
    REQUEST_LIMIT_VARIABLE,
    SWITCH_ERROR,
    SWITCH_VALUES,
    TRUSTED_PROXIES_VARIABLE,
    USAGE_FILE_VARIABLE,
    WHOLE_NUMBER_ERROR,
)
from .errors import ChatRefusedError
from .schemas import Settings

logger = logging.getLogger(LOGGER_NAME)


def get_ip_salt() -> str:
    return os.environ.get(IP_SALT_VARIABLE, "")


# The key of the owner. It goes only to the client of Anthropic: never log, store or return it.
def get_anthropic_key() -> str:
    return os.environ.get(KEY_VARIABLE, "")


# Without the key or the salt the chat is off.
def check_secrets() -> None:
    if not get_anthropic_key() or not get_ip_salt():
        logger.warning(NOT_CONFIGURED_LOG)
        raise ChatRefusedError(WarningCode.NOT_CONFIGURED)


# SystemExit stops the server and prints only its text, without the lines of the code.
def get_whole_number(variable: str, default: int) -> int:
    value = os.environ.get(variable) or str(default)

    # isdecimal: only digits, so no sign, no dot and no spaces.
    if not value.isdecimal():
        raise SystemExit(WHOLE_NUMBER_ERROR % variable)

    return int(value)


def get_number(variable: str, default: float) -> float:
    try:
        number = float(os.environ.get(variable) or default)
    except ValueError:
        raise SystemExit(NUMBER_ERROR % variable) from None

    # Python also reads "nan" and "inf" as numbers.
    if not isfinite(number) or number < 0:
        raise SystemExit(NUMBER_ERROR % variable)

    return number


def get_switch(variable: str) -> bool:
    value = os.environ.get(variable) or "false"

    if value not in SWITCH_VALUES:
        raise SystemExit(SWITCH_ERROR % variable)

    return SWITCH_VALUES[value]


# uvicorn uses these addresses to find the visitor's address, but does not report a wrong one.
def check_trusted_proxies() -> None:
    value = os.environ.get(TRUSTED_PROXIES_VARIABLE)

    # Without the variable uvicorn trusts only this computer.
    if value is None:
        return

    try:
        for entry in value.split(","):
            # A single address is read as a network of one address.
            network = ip_network(entry.strip())

            # A network of all addresses means the same as "*".
            if network.prefixlen == 0:
                raise ValueError
    except ValueError:
        raise SystemExit(PROXIES_ERROR % TRUSTED_PROXIES_VARIABLE) from None


# create_app calls it first, so a wrong value stops the start. @cache keeps the result of the
# first call, so the variables are read only once.
@cache
def get_settings() -> Settings:
    check_trusted_proxies()

    return Settings(
        request_limit=get_whole_number(REQUEST_LIMIT_VARIABLE, DEFAULT_REQUEST_LIMIT),
        daily_cap_usd=get_number(DAILY_CAP_VARIABLE, DEFAULT_DAILY_CAP_USD),
        monthly_cap_usd=get_number(MONTHLY_CAP_VARIABLE, DEFAULT_MONTHLY_CAP_USD),
        has_docs=get_switch(DOCS_VARIABLE),
    )


def get_usage_file() -> str:
    return os.environ.get(USAGE_FILE_VARIABLE) or str(DEFAULT_USAGE_FILE)
