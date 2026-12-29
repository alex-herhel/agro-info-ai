from datetime import date, timedelta

import pytest

from app.mcp_server.climate import get_last_complete_year
from app.mcp_server.errors import WeatherUnavailableError
from app.mcp_server.metrics import get_climate_metrics
from app.mcp_server.schemas import DailyWeather


def create_daily_weather(from_year, to_year, **values):
    start = date(from_year, 1, 1)
    day_count = (date(to_year, 12, 31) - start).days + 1
    days = [start + timedelta(days=index) for index in range(day_count)]
    fields = ["temperature_2m_mean", "temperature_2m_min", "precipitation_sum"]
    weather = {field: [1.0] * day_count for field in fields}

    for field, get_value in values.items():
        weather[field] = [get_value(day) for day in days]

    return DailyWeather(time=days, **weather)


@pytest.mark.parametrize(
    ("today", "year"),
    [
        (date(2025, 12, 31), 2024),
        (date(2026, 1, 1), 2024),
        (date(2026, 1, 6), 2024),
        (date(2026, 1, 7), 2025),
        (date(2026, 12, 29), 2025),
    ],
)
def test_year_is_complete_seven_days_after_its_end(today, year):
    assert get_last_complete_year(today) == year


def test_temperature_is_the_mean_of_daily_means():
    weather = create_daily_weather(
        2023, 2024, temperature_2m_mean=lambda day: day.month + (day.year - 2023)
    )

    temperature = get_climate_metrics(weather, 2023, 2024).temperature

    assert temperature.monthly == [month + 0.5 for month in range(1, 13)]
    assert temperature.annual == 7.0


def test_precipitation_is_the_average_monthly_total_with_a_leap_year():
    weather = create_daily_weather(2023, 2024)

    precipitation = get_climate_metrics(weather, 2023, 2024).precipitation

    assert precipitation.monthly == [31, 28.5, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    assert precipitation.annual == 365.5


@pytest.mark.parametrize(("minimum", "january"), [(-0.1, 31), (0, 0), (0.1, 0)])
def test_frost_day_is_strictly_below_zero(minimum, january):
    weather = create_daily_weather(
        2023, 2024, temperature_2m_min=lambda day: minimum if day.month == 1 else 5
    )

    frost_days = get_climate_metrics(weather, 2023, 2024).frost_days

    assert frost_days.monthly == [january] + [0] * 11
    assert frost_days.annual == january


def test_missing_days_are_skipped():
    weather = create_daily_weather(
        2023, 2023, precipitation_sum=lambda day: None if day.day == 1 else 2.0
    )

    precipitation = get_climate_metrics(weather, 2023, 2023).precipitation

    assert precipitation.monthly[0] == 62
    assert precipitation.annual == 730


def test_mostly_empty_month_makes_the_weather_unavailable():
    weather = create_daily_weather(
        2023, 2023, temperature_2m_mean=lambda day: None if day.month == 5 and day.day > 9 else 1
    )

    with pytest.raises(WeatherUnavailableError):
        get_climate_metrics(weather, 2023, 2023)


def test_small_negative_value_is_not_minus_zero():
    weather = create_daily_weather(2023, 2023, temperature_2m_mean=lambda day: -0.01)

    assert str(get_climate_metrics(weather, 2023, 2023).temperature.annual) == "0.0"
