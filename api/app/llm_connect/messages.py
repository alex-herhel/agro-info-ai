from datetime import date

from ..common.constants import Language
from ..common.models import Climate, YearValues
from .constants import LANGUAGE_NAMES, METRIC_DESCRIPTIONS
from .prompts import ANSWER_MESSAGE, CLASSIFY_MESSAGE


def get_classify_message(question: str) -> str:
    return CLASSIFY_MESSAGE.format(question=question)


# For example "2021: -1.9 -3.6 ... 0.4 | 9.8": twelve months, then the year.
def get_year_line(values: YearValues) -> str:
    months = " ".join(f"{value:g}" for value in values.monthly)

    return f"{values.year}: {months} | {values.annual:g}"


def get_weather_table(climate: Climate) -> str:
    sections = []

    for metric, years in climate.metrics.items():
        header = f"{metric}: {METRIC_DESCRIPTIONS[metric]}"
        sections.append("\n".join([header, *map(get_year_line, years)]))

    return "\n\n".join(sections)


def get_answer_message(question: str, language: Language, climate: Climate) -> str:
    return ANSWER_MESSAGE.format(
        question=question,
        today=date.today().isoformat(),
        language=LANGUAGE_NAMES[language],
        weather=get_weather_table(climate),
    )
