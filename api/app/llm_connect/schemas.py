from dataclasses import dataclass
from typing import Annotated

from anthropic.types import ThinkingConfigParam
from pydantic import BaseModel, Field, StringConstraints

from ..common.constants import ChartMetric, WarningCode
from ..harness.schemas import CostStep, PaidStep
from .constants import QuestionCategory


# What the model must return for the classification.
class QuestionClass(BaseModel):
    category: QuestionCategory
    score: Annotated[int, Field(ge=0, le=100)]


# What the model must return for the answer. An empty answer is an invalid one.
class ModelAnswer(BaseModel):
    answer: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
    charts: list[ChartMetric]


# The settings of one kind of call.
@dataclass
class ModelCall:
    step: PaidStep
    model: str
    prompt: str
    output_type: type[QuestionClass] | type[ModelAnswer]
    max_tokens: int
    timeout: float
    thinking: ThinkingConfigParam


# Either `output` or `problem` is set.
@dataclass
class ModelReply:
    output: QuestionClass | ModelAnswer | None
    problem: WarningCode | None
    cost_steps: list[CostStep]
    is_cost_unknown: bool = False
