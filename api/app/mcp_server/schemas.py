from datetime import date

from pydantic import BaseModel

DailyValues = list[float | None]


class DailyWeather(BaseModel):
    time: list[date]
    temperature_2m_mean: DailyValues
    temperature_2m_min: DailyValues
    precipitation_sum: DailyValues


class OpenMeteoResponse(BaseModel):
    daily: DailyWeather
