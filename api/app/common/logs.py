import logging
import traceback

from .constants import LIBRARY_LOGGER_NAMES, LOGGER_NAME, UNEXPECTED_ERROR_LOG

logger = logging.getLogger(LOGGER_NAME)


def update_library_log_levels() -> None:
    for name in LIBRARY_LOGGER_NAMES:
        logging.getLogger(name).setLevel(logging.WARNING)


# The error message can repeat the input, so only the error type and the code lines are logged.
def log_unexpected_error(error: Exception) -> None:
    error_name = type(error).__name__
    code_lines = "".join(traceback.format_tb(error.__traceback__))

    logger.error(UNEXPECTED_ERROR_LOG, error_name, code_lines)
