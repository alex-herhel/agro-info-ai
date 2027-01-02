import pytest

from app.common.constants import ChartMetric
from app.mcp_server.constants import METRIC_RULES
from app.mcp_server.errors import WeatherUnavailableError
from app.mcp_server.metrics import get_summary


@pytest.mark.parametrize(
    ("metric", "daily_values", "expected"),
    [
        (ChartMetric.TEMPERATURE, [-10, 0, 40], 10),
        (ChartMetric.PRECIPITATION, [1, 2, 3], 6),
        (ChartMetric.LOWEST_TEMPERATURE, [-3, -12, 5], -12),
        # 0 °C is not frost, 30 °C is a hot day, 1 cm is a day with snow.
        (ChartMetric.FROST_DAYS, [-0.1, 0, 5], 1),
        (ChartMetric.HOT_DAYS, [29.9, 30, 35], 2),
        (ChartMetric.SNOW_DAYS, [0, 0.009, 0.01], 1),
        (ChartMetric.SOIL_MOISTURE, [0.2, 0.3], 25),
    ],
)
def test_metric_summarises_its_days(
    metric: ChartMetric, daily_values: list[float], expected: float
) -> None:
    assert get_summary(daily_values, METRIC_RULES[metric]) == pytest.approx(expected)


def test_missing_days_do_not_lower_a_total() -> None:
    half_of_the_month = [2] * 15 + [None] * 15

    assert get_summary(half_of_the_month, METRIC_RULES[ChartMetric.PRECIPITATION]) == 60


@pytest.mark.parametrize("filled_days", [0, 14])
def test_month_with_less_than_half_of_its_days_has_no_weather(filled_days: int) -> None:
    month = [2] * filled_days + [None] * (30 - filled_days)

    with pytest.raises(WeatherUnavailableError):
        get_summary(month, METRIC_RULES[ChartMetric.PRECIPITATION])
