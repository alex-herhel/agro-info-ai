from ..common.constants import StepName
from ..harness.constants import ANSWER_TIMEOUT, CLASSIFY_TIMEOUT
from .constants import ANSWER_MAX_TOKENS, ANSWER_MODEL, CLASSIFY_MAX_TOKENS, CLASSIFY_MODEL
from .prompts import ANSWER_PROMPT, CLASSIFY_PROMPT
from .schemas import ModelAnswer, ModelCall, QuestionClass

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
