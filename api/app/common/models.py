from typing import Annotated

from pydantic import BaseModel, Field

from .constants import MONTHS_IN_YEAR, ChartMetric

MonthlyValues = Annotated[list[float], Field(min_length=MONTHS_IN_YEAR, max_length=MONTHS_IN_YEAR)]


class YearValues(BaseModel):
    year: int
    monthly: MonthlyValues
    annual: float


# The MCP server returns it and the chat reads it.
class Climate(BaseModel):
    from_year: int
    to_year: int
    metrics: dict[ChartMetric, list[YearValues]]
