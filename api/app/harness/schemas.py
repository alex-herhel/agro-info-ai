from typing import Literal

from pydantic import BaseModel

from ..common.constants import ChartMetric, StepName, WarningCode
from ..common.models import Climate

# The steps that call the model.
PaidStep = Literal[StepName.CLASSIFY, StepName.WRITE_ANSWER]


# Only hashes: neither the cookie nor the address can be read from them.
class Visitor(BaseModel):
    cookie_hash: str
    ip_hash: str


# The time of a request in UTC, such as "2026-12" and "2026-12-30".
class Period(BaseModel):
    month: str
    day: str


# The settings that are checked when the server starts. The key and the salt are not here.
class Settings(BaseModel):
    request_limit: int
    daily_cap_usd: float
    monthly_cap_usd: float
    has_docs: bool


class ModelPrice(BaseModel):
    input: float
    output: float


class CostStep(BaseModel):
    name: PaidStep
    model: str
    input_tokens: int
    output_tokens: int
    usd: float


class Reply(BaseModel):
    problem: WarningCode | None = None
    climate: Climate | None = None
    charts: list[ChartMetric] = []
    answer: str | None = None
    cost_steps: list[CostStep] = []
    # A call ended without its token numbers, but Anthropic may still charge for it.
    is_cost_unknown: bool = False
    # The message was taken from the visitor's requests.
    is_counted: bool = False
