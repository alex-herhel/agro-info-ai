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

# Set here so that no environment variable can send the key to another address.
ANTHROPIC_URL = "https://api.anthropic.com"
MODEL_FAILURE_LOG = "The model did not answer: %s"


class QuestionCategory(StrEnum):
    AGRO_QUESTION = "AGRO_QUESTION"
    NO_RELATED_QUESTION = "NO_RELATED_QUESTION"


COORDINATE_PLACEHOLDER = "[coordinates]"

_NUMBER = r"-?\d{1,3}(?:[.,]\d+)?"
_DIRECTION = r"(?:[NSEW]\b|(?:пн|сх|північн\w*|східн\w*)\.?\s*(?:ш|д)\w*|(?:с|в)\.\s*(?:ш|д)\b)"

# The order matters: the longer forms go first.
COORDINATE_PATTERNS = [
    # 49°36'12"N
    rf"\d{{1,3}}\s*°\s*\d{{1,2}}(?:[.,]\d+)?\s*['′’](?:\s*\d{{1,2}}(?:[.,]\d+)?\s*[\"″”])?\s*{_DIRECTION}?",
    # 49.60° N
    rf"(?<![\d.,]){_NUMBER}\s*(?:°\s*)?{_DIRECTION}",
    # latitude: 49.6
    rf"\b(?:lat|lon|lng|широт|довгот|долгот)\w*\W{{0,3}}{_NUMBER}",
    # 49.60, 31.50
    rf"(?<![\d.]){_NUMBER}[,;\s]+{_NUMBER}(?![\d.])",
    # 49.6 and 31.5
    r"(?<![\d.])\d{2}[.,]\d+\s+(?:and|і|й|та|и)\s+\d{2}[.,]\d+(?![\d.])",
    # 49.60
    r"(?<![\d.])-?\d{1,3}[.,]\d{2,}(?![\d.])",
]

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
