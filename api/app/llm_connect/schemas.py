from dataclasses import dataclass
from typing import Annotated, Literal

from anthropic.types import ThinkingConfigParam
from pydantic import BaseModel, Field, StringConstraints

from ..common.constants import ChartMetric, StepName, WarningCode
from .constants import QuestionCategory

# The steps that call the model.
PaidStep = Literal[StepName.CLASSIFY, StepName.WRITE_ANSWER]


# What the model must return for the classification.
class QuestionClass(BaseModel):
    category: QuestionCategory
    score: Annotated[int, Field(ge=0, le=100)]


# What the model must return for the answer. An empty answer is an invalid one.
class ModelAnswer(BaseModel):
    answer: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
    charts: list[ChartMetric]


class CostStep(BaseModel):
    name: PaidStep
    model: str
    input_tokens: int
    output_tokens: int
    usd: float


# A plain @dataclass from here on: only our own code fills these in. The pydantic models above
# check data from outside or are turned into JSON.
@dataclass
class ModelPrice:
    input: float
    output: float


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


# What one call of the model gave. Either `output` or `problem` is set.
@dataclass
class ModelCallResult:
    output: QuestionClass | ModelAnswer | None
    problem: WarningCode | None
    cost_steps: list[CostStep]
    is_cost_unknown: bool = False
