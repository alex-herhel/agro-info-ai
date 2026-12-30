from statistics import fmean

from ..common.constants import MONTHS_IN_YEAR
from ..common.models import Climate, YearValues
from .constants import METRIC_RULES, MIN_FILLED_SHARE, RESULT_DIGITS
from .errors import WeatherUnavailableError
from .schemas import DailyValues, DailyWeather, MetricRule, Summary


def get_is_counted(value: float, rule: MetricRule) -> bool:
    if rule.below is not None:
        return value < rule.below

    return value >= rule.at_least


# One number for a month or a year of daily values.
def get_summary(values: DailyValues, rule: MetricRule) -> float:
    filled_values = [value for value in values if value is not None]

    if not filled_values or len(filled_values) < len(values) * MIN_FILLED_SHARE:
        raise WeatherUnavailableError

    if rule.summary == Summary.MIN:
        return min(filled_values)

    if rule.summary == Summary.MEAN:
        return fmean(filled_values) * rule.multiplier

    if rule.summary == Summary.COUNT:
        filled_values = [get_is_counted(value, rule) for value in filled_values]

    # The daily average times the number of days: a missing day does not lower the total.
    return fmean(filled_values) * len(values)


def get_rounded(value: float) -> float:
    # Adding zero turns -0.0 into 0.0.
    return round(value, RESULT_DIGITS) + 0.0


def get_year_values(weather: DailyWeather, rule: MetricRule, year: int) -> YearValues:
    months: list[DailyValues] = [[] for _ in range(MONTHS_IN_YEAR)]

    for day, value in zip(weather.time, getattr(weather, rule.variable), strict=True):
        if day.year == year:
            months[day.month - 1].append(value)

    all_values = [value for month in months for value in month]

    return YearValues(
        year=year,
        monthly=[get_rounded(get_summary(month, rule)) for month in months],
        annual=get_rounded(get_summary(all_values, rule)),
    )


def get_climate_metrics(weather: DailyWeather, from_year: int, to_year: int) -> Climate:
    years = range(from_year, to_year + 1)

    metrics = {
        metric: [get_year_values(weather, rule, year) for year in years]
        for metric, rule in METRIC_RULES.items()
    }

    return Climate(from_year=from_year, to_year=to_year, metrics=metrics)
