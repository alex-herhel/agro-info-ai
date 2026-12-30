from datetime import date
from enum import StrEnum

from pydantic import BaseModel

DailyValues = list[float | None]


class DailyWeather(BaseModel):
    time: list[date]
    temperature_2m_mean: DailyValues
    temperature_2m_min: DailyValues
    temperature_2m_max: DailyValues
    precipitation_sum: DailyValues
    snow_depth_mean: DailyValues
    soil_moisture_0_to_7cm_mean: DailyValues


class OpenMeteoResponse(BaseModel):
    daily: DailyWeather


class Summary(StrEnum):
    MEAN = "mean"
    SUM = "sum"
    MIN = "min"
    # The number of days that are below or at least at a limit.
    COUNT = "count"


# How the values of a chart are made from one daily variable.
class MetricRule(BaseModel):
    variable: str
    summary: Summary
    below: float | None = None
    at_least: float | None = None
    multiplier: float = 1
