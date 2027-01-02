from ..common.constants import StepName
from .constants import (
    ANSWER_MAX_TOKENS,
    ANSWER_MODEL,
    ANSWER_TIMEOUT,
    CLASSIFY_MAX_TOKENS,
    CLASSIFY_MODEL,
    CLASSIFY_TIMEOUT,
    HAIKU,
)
from .prompts import ANSWER_PROMPT, CLASSIFY_PROMPT
from .schemas import ModelAnswer, ModelCall, ModelPrice, QuestionClass

CLASSIFY_CALL = ModelCall(
    step=StepName.CLASSIFY,
    model=CLASSIFY_MODEL,
    prompt=CLASSIFY_PROMPT,
    output_type=QuestionClass,
    max_tokens=CLASSIFY_MAX_TOKENS,
    timeout=CLASSIFY_TIMEOUT,
    thinking={"type": "disabled"},
)

ANSWER_CALL = ModelCall(
    step=StepName.WRITE_ANSWER,
    model=ANSWER_MODEL,
    prompt=ANSWER_PROMPT,
    output_type=ModelAnswer,
    max_tokens=ANSWER_MAX_TOKENS,
    timeout=ANSWER_TIMEOUT,
    thinking={"type": "adaptive"},
)

# Dollars per million tokens for prompts up to 100,000 tokens. Longer prompts cost more, but the
# limit of the message length keeps every prompt far below that.
MODEL_PRICES = {HAIKU: ModelPrice(input=0.10, output=0.50)}
