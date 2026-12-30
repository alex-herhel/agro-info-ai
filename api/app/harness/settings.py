import logging
import os

from ..common.constants import LOGGER_NAME, WarningCode
from .constants import (
    DEFAULT_MONTHLY_CAP_USD,
    DEFAULT_REQUEST_LIMIT,
    DEFAULT_USAGE_FILE,
    IP_SALT_VARIABLE,
    KEY_VARIABLE,
    MONTHLY_CAP_VARIABLE,
    NOT_CONFIGURED_LOG,
    REQUEST_LIMIT_VARIABLE,
    USAGE_FILE_VARIABLE,
)
from .errors import ChatRefusedError

logger = logging.getLogger(LOGGER_NAME)


def get_ip_salt() -> str:
    return os.environ.get(IP_SALT_VARIABLE, "")


# The key of the owner. It goes only to the client of Anthropic: never log, store or return it.
def get_anthropic_key() -> str:
    key = os.environ.get(KEY_VARIABLE)

    if not key or not get_ip_salt():
        logger.warning(NOT_CONFIGURED_LOG)
        raise ChatRefusedError(WarningCode.NOT_CONFIGURED)

    return key


def get_request_limit() -> int:
    return int(os.environ.get(REQUEST_LIMIT_VARIABLE) or DEFAULT_REQUEST_LIMIT)


def get_monthly_cap_usd() -> float:
    return float(os.environ.get(MONTHLY_CAP_VARIABLE) or DEFAULT_MONTHLY_CAP_USD)


def get_usage_file() -> str:
    return os.environ.get(USAGE_FILE_VARIABLE) or str(DEFAULT_USAGE_FILE)
