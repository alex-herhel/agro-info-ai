from enum import StrEnum

from ..common.constants import ChartMetric, Language

HAIKU = "claude-haiku-5-5"
CLASSIFY_MODEL = HAIKU
ANSWER_MODEL = HAIKU

AI_EFFORT = "low"
# The classification is two short values, without thinking.
CLASSIFY_MAX_TOKENS = 200
# The thinking of the model counts here too.
ANSWER_MAX_TOKENS = 4000
MAX_CHARTS = 4

# In seconds. With WEATHER_TIMEOUT of mcp_client they are 51.5, less than the 55 the browser waits
# (CHAT_API_TIMEOUT). Next.js gives up after 30 seconds of silence, so no step may be longer.
CLASSIFY_TIMEOUT = 10
ANSWER_TIMEOUT = 20

TOKENS_IN_PRICE = 1_000_000
USD_DIGITS = 7

# Why the model stopped writing: it refused to answer.
REFUSAL_STOP_REASON = "refusal"

# Set here so that no environment variable can send the key to another address.
ANTHROPIC_URL = "https://api.anthropic.com"
MODEL_FAILURE_LOG = "The model did not answer: %s"


class QuestionCategory(StrEnum):
    AGRO_QUESTION = "AGRO_QUESTION"
    NO_RELATED_QUESTION = "NO_RELATED_QUESTION"


LANGUAGE_NAMES = {Language.ENGLISH: "English", Language.UKRAINIAN: "Ukrainian"}

# The headers of the weather table in the message for the model.
METRIC_DESCRIPTIONS = {
    ChartMetric.TEMPERATURE: "mean air temperature, °C | mean of the year",
    ChartMetric.PRECIPITATION: "precipitation, mm | total of the year",
    ChartMetric.LOWEST_TEMPERATURE: "lowest air temperature, °C | lowest of the year",
    ChartMetric.FROST_DAYS: "days with a minimum below 0 °C | days in the year",
    ChartMetric.HOT_DAYS: "days with a maximum of 30 °C or more | days in the year",
    ChartMetric.SNOW_DAYS: "days with 1 cm of snow or more | days in the year",
    ChartMetric.SOIL_MOISTURE: "moisture of the top 7 cm of soil, % of volume | mean of the year",
}
