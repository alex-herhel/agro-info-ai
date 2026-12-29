from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from ....common.models import ClimateMetric
from .constants import (
    ChartMetric,
    LatitudeRange,
    LongitudeRange,
    MessageLength,
    OblastCode,
    PlotPoints,
    WarningCode,
)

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


class RequestModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class PlotSelection(RequestModel):
    kind: Literal["plot"]
    points: list[Point] = Field(min_length=PlotPoints.MIN, max_length=PlotPoints.MAX)


class OblastSelection(RequestModel):
    kind: Literal["oblast"]
    code: OblastCode


Selection = Annotated[PlotSelection | OblastSelection, Field(discriminator="kind")]


class ChatRequest(RequestModel):
    message: Message
    selection: Selection | None


class Center(BaseModel):
    latitude: float
    longitude: float


class SelectedPlot(BaseModel):
    kind: Literal["plot"]
    point_count: int
    center: Center


class SelectedOblast(BaseModel):
    kind: Literal["oblast"]
    code: OblastCode


SelectedArea = Annotated[SelectedPlot | SelectedOblast, Field(discriminator="kind")]


class SelectionBlock(BaseModel):
    type: Literal["selection"]
    selection: SelectedArea | None


class ChartSeries(ClimateMetric):
    from_year: int
    to_year: int


class ChartBlock(BaseModel):
    type: Literal["chart"]
    metric: ChartMetric
    series: list[ChartSeries]


class WarningBlock(BaseModel):
    type: Literal["warning"]
    code: WarningCode


Block = Annotated[SelectionBlock | ChartBlock | WarningBlock, Field(discriminator="type")]


class ChatResponse(BaseModel):
    blocks: list[Block]
