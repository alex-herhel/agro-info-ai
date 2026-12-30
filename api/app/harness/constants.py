from pathlib import Path

from ..llm_connect.constants import HAIKU
from .schemas import ModelPrice

# The variables of api/.env.
KEY_VARIABLE = "AGRO_INFO_ANTHROPIC_KEY"
IP_SALT_VARIABLE = "AGRO_INFO_IP_SALT"
REQUEST_LIMIT_VARIABLE = "AGRO_INFO_REQUEST_LIMIT"
MONTHLY_CAP_VARIABLE = "AGRO_INFO_MONTHLY_CAP_USD"
USAGE_FILE_VARIABLE = "AGRO_INFO_USAGE_FILE"

DEFAULT_REQUEST_LIMIT = 2
DEFAULT_MONTHLY_CAP_USD = 1
DEFAULT_USAGE_FILE = Path(__file__).parents[2] / "usage.sqlite3"

NOT_CONFIGURED_LOG = f"The chat is off: set {KEY_VARIABLE} and {IP_SALT_VARIABLE} in api/.env"
USAGE_FAILURE_LOG = "The usage store failed: %s"

# Time limits, in seconds. Together they are 51.5, less than the 55 the browser waits
# (CHAT_API_TIMEOUT). Next.js gives up after 30 seconds of silence, so no step may be longer.
CLASSIFY_TIMEOUT = 10
# Longer than the 20 seconds the MCP server waits for Open-Meteo.
WEATHER_TIMEOUT = 21.5
ANSWER_TIMEOUT = 20

# More than one request can cost: two prompts with the longest message in the rarest letters
# (about 40,000 tokens) and two full answers are less than $0.007.
RESERVED_USD = 0.01

# Dollars per million tokens for prompts up to 100,000 tokens. Longer prompts cost more, but the
# limit of the message length keeps every prompt far below that.
MODEL_PRICES = {HAIKU: ModelPrice(input=0.10, output=0.50)}
TOKENS_IN_PRICE = 1_000_000
USD_DIGITS = 7

MONTH_FORMAT = "%Y-%m"
# One home or phone network gets a whole range of IPv6 addresses of this size.
IPV6_NETWORK_BITS = 64
