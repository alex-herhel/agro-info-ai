import operator
from dataclasses import dataclass
from typing import Annotated, TypedDict

from anthropic import AsyncAnthropic

from ..common.constants import ChartMetric, Language, WarningCode
from ..common.models import Climate
from ..llm_connect.schemas import CostStep


# What the steps read and add. The key and the plot are never here.
class ChatState(TypedDict, total=False):
    question: str
    language: Language

    # If a step sets it, the graph stops.
    problem: WarningCode | None
    climate: Climate | None
    charts: list[ChartMetric]
    answer: str
    # operator.add: LangGraph adds the steps of each call to the list instead of replacing it.
    cost_steps: Annotated[list[CostStep], operator.add]
    is_cost_unknown: bool


# What the steps use but do not change. The client holds the key.
# A @dataclass, not a pydantic model: our own code fills it in, so there is nothing to check.
@dataclass
class ChatContext:
    client: AsyncAnthropic
    plot: list[tuple[float, float]]
