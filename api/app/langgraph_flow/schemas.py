from pydantic import BaseModel

from ..common.constants import ChartMetric, StepName, WarningCode
from ..common.models import Climate
from ..llm_connect.schemas import CostStep


# The whole reply to the visitor, or as much of it as is ready.
class ChatReply(BaseModel):
    problem: WarningCode | None = None
    climate: Climate | None = None
    charts: list[ChartMetric] = []
    answer: str | None = None
    cost_steps: list[CostStep] = []
    # A call ended without its token numbers, but Anthropic may still charge for it.
    is_cost_unknown: bool = False
    # The message was taken from the visitor's requests.
    is_counted: bool = False


# What arrives while the graph runs: a step that has started, the next piece of the answer, or the
# reply so far. A StepName is a string too, so code that tells them apart checks for it first.
ReplyPart = StepName | str | ChatReply
