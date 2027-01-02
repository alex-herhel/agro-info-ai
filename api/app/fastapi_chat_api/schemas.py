from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from ..common.constants import ChartMetric, Language, StepName, WarningCode
from ..common.models import YearValues
from ..llm_connect.schemas import CostStep
from .constants import LatitudeRange, LongitudeRange, MessageLength, PlotPoints

Message = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=MessageLength.MIN, max_length=MessageLength.MAX
    ),
]

Longitude = Annotated[
    float,
    Field(strict=True, allow_inf_nan=False, ge=LongitudeRange.MIN, le=LongitudeRange.MAX),
]
Latitude = Annotated[
    float,
    Field(strict=True, allow_inf_nan=False, ge=LatitudeRange.MIN, le=LatitudeRange.MAX),
]
Point = tuple[Longitude, Latitude]
Plot = Annotated[list[Point], Field(min_length=PlotPoints.MIN, max_length=PlotPoints.MAX)]


class ChatRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    message: Message
    plot: Plot | None
    language: Language = Language.ENGLISH


# How many requests the visitor has in all and how many are left. About the spending limit it says
# only yes or no: the amounts never leave the server.
class RequestLimit(BaseModel):
    total: int
    left: int
    is_budget_reached: bool


class ChartBlock(BaseModel):
    type: Literal["chart"]
    metric: ChartMetric
    series: list[YearValues]


class WarningBlock(BaseModel):
    type: Literal["warning"]
    code: WarningCode


class TextBlock(BaseModel):
    type: Literal["text"]
    text: str
    # The years of the weather that the model judged.
    from_year: int
    to_year: int


class CostBlock(BaseModel):
    type: Literal["cost"]
    steps: list[CostStep]
    total_usd: float


Block = Annotated[
    ChartBlock | WarningBlock | TextBlock | CostBlock,
    Field(discriminator="type"),
]


# The server starts the next step of the answer.
class StageEvent(BaseModel):
    type: Literal["stage"]
    stage: StepName


# The next piece of the AI answer.
class DeltaEvent(BaseModel):
    type: Literal["delta"]
    text: str


# The whole reply. It is always the last event.
class ResultEvent(BaseModel):
    type: Literal["result"]
    blocks: list[Block]
    # Whether this message was taken from the visitor's requests.
    is_counted: bool


ChatEvent = Annotated[StageEvent | DeltaEvent | ResultEvent, Field(discriminator="type")]
