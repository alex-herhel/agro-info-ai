from typing import Annotated

from pydantic import BaseModel, Field
from pydantic.json_schema import SkipJsonSchema

from .constants import MONTHS_IN_YEAR

MonthlyValues = Annotated[list[float], Field(min_length=MONTHS_IN_YEAR, max_length=MONTHS_IN_YEAR)]


class InvalidField(BaseModel):
    field: str
    detail: str


class ErrorResponse(BaseModel):
    type: str
    title: str
    status: int
    detail: str
    service: str

    errors: list[InvalidField] | SkipJsonSchema[None] = Field(
        default=None, json_schema_extra=lambda schema: schema.pop("default", None)
    )


class ClimateMetric(BaseModel):
    monthly: MonthlyValues
    annual: float


# The MCP server returns it and the chat reads it.
class Climate(BaseModel):
    from_year: int
    to_year: int
    temperature: ClimateMetric
    precipitation: ClimateMetric
    frost_days: ClimateMetric
