import re

from .constants import COORDINATE_PATTERNS, COORDINATE_PLACEHOLDER


def get_message_without_coordinates(message: str) -> str:
    for pattern in COORDINATE_PATTERNS:
        message = re.sub(pattern, COORDINATE_PLACEHOLDER, message, flags=re.IGNORECASE)

    return message
