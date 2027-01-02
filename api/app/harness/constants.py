from pathlib import Path

from ..common.constants import StepName

# The variables of api/.env.
KEY_VARIABLE = "AGRO_INFO_ANTHROPIC_KEY"
IP_SALT_VARIABLE = "AGRO_INFO_IP_SALT"
REQUEST_LIMIT_VARIABLE = "AGRO_INFO_REQUEST_LIMIT"
DAILY_CAP_VARIABLE = "AGRO_INFO_DAILY_CAP_USD"
MONTHLY_CAP_VARIABLE = "AGRO_INFO_MONTHLY_CAP_USD"
USAGE_FILE_VARIABLE = "AGRO_INFO_USAGE_FILE"
DOCS_VARIABLE = "AGRO_INFO_DOCS"
# The name belongs to uvicorn: it reads the variable itself.
TRUSTED_PROXIES_VARIABLE = "FORWARDED_ALLOW_IPS"

DEFAULT_REQUEST_LIMIT = 3
DEFAULT_DAILY_CAP_USD = 0.20
DEFAULT_MONTHLY_CAP_USD = 1
DEFAULT_USAGE_FILE = Path(__file__).parents[2] / "usage.sqlite3"

# The values of an on/off setting.
SWITCH_VALUES = {"true": True, "false": False}

WHOLE_NUMBER_ERROR = "%s must be a whole number, 0 or more"
NUMBER_ERROR = "%s must be a number, 0 or more, with a dot for decimals"
SWITCH_ERROR = "%s must be true or false"
PROXIES_ERROR = "%s must be IP addresses or networks, separated by commas"

NOT_CONFIGURED_LOG = f"The chat is off: set {KEY_VARIABLE} and {IP_SALT_VARIABLE} in api/.env"
USAGE_FAILURE_LOG = "The usage store failed: %s"

# More than one request can cost: two prompts with the longest message in the rarest letters
# (about 40,000 tokens) and two full answers are less than $0.007.
RESERVED_USD = 0.01
# The most that one step can cost. It is charged when the visitor leaves during this step, because
# Anthropic can still charge for the call. The weather is free.
UNFINISHED_STEP_USD = {StepName.CLASSIFY: 0.0025, StepName.WRITE_ANSWER: 0.0045}

MONTH_FORMAT = "%Y-%m"
DAY_FORMAT = "%Y-%m-%d"
# One home or phone network gets a whole range of IPv6 addresses of this size.
IPV6_NETWORK_BITS = 64
