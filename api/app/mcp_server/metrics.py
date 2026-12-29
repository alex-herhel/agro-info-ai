from datetime import date

from ..common.constants import MONTHS_IN_YEAR
from ..common.models import Climate, ClimateMetric
from .constants import FROST_TEMPERATURE, MIN_FILLED_SHARE, RESULT_DIGITS
from .errors import WeatherUnavailableError
from .schemas import DailyValues, DailyWeather


def get_daily_average(values: DailyValues) -> float:
    filled_values = [value for value in values if value is not None]

    if not filled_values or len(filled_values) < len(values) * MIN_FILLED_SHARE:
        raise WeatherUnavailableError

    return sum(filled_values) / len(filled_values)


def get_rounded(value: float) -> float:
    # Adding zero turns -0.0 into 0.0.
    return round(value, RESULT_DIGITS) + 0.0


def get_values_by_month(days: list[date], values: DailyValues) -> list[DailyValues]:
    months: list[DailyValues] = [[] for _ in range(MONTHS_IN_YEAR)]

    for day, value in zip(days, values, strict=True):
        months[day.month - 1].append(value)

    return months


def get_average_metric(days: list[date], values: DailyValues) -> ClimateMetric:
    months = get_values_by_month(days, values)
    monthly = [get_rounded(get_daily_average(month)) for month in months]
    annual = get_rounded(get_daily_average(values))

    return ClimateMetric(monthly=monthly, annual=annual)


# The daily average times the number of days: a missing day does not lower the total.
def get_total_metric(days: list[date], values: DailyValues, year_count: int) -> ClimateMetric:
    months = get_values_by_month(days, values)
    totals = [get_daily_average(month) * len(month) / year_count for month in months]
    monthly = [get_rounded(total) for total in totals]
    annual = get_rounded(sum(totals))

    return ClimateMetric(monthly=monthly, annual=annual)


def get_frost_flags(min_temperatures: DailyValues) -> DailyValues:
    return [None if value is None else value < FROST_TEMPERATURE for value in min_temperatures]


def get_climate_metrics(weather: DailyWeather, from_year: int, to_year: int) -> Climate:
    days = weather.time
    year_count = to_year - from_year + 1
    frost_flags = get_frost_flags(weather.temperature_2m_min)

    return Climate(
        from_year=from_year,
        to_year=to_year,
        temperature=get_average_metric(days, weather.temperature_2m_mean),
        precipitation=get_total_metric(days, weather.precipitation_sum, year_count),
        frost_days=get_total_metric(days, frost_flags, year_count),
    )
