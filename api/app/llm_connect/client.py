import asyncio
import logging
from collections.abc import Callable
from http import HTTPStatus

from anthropic import APIStatusError, AsyncAnthropic, AsyncMessageStream, transform_schema
from anthropic.types import Message, OutputConfigParam
from jiter import from_json
from pydantic import ValidationError

from ..common.constants import LOGGER_NAME, WarningCode
from .constants import AI_EFFORT, ANTHROPIC_URL, MODEL_FAILURE_LOG, REFUSAL_STOP_REASON
from .cost import get_cost_step
from .schemas import ModelAnswer, ModelCall, ModelCallResult, QuestionClass

logger = logging.getLogger(LOGGER_NAME)


def create_ai_client(api_key: str) -> AsyncAnthropic:
    return AsyncAnthropic(
        api_key=api_key, base_url=ANTHROPIC_URL, max_retries=0, open_telemetry=False
    )


def get_output_config(call: ModelCall) -> OutputConfigParam:
    schema = transform_schema(call.output_type)

    return {"effort": AI_EFFORT, "format": {"type": "json_schema", "schema": schema}}


# Anthropic answered with an error status at once: nothing was generated and nothing is charged.
def get_is_rejected(error: Exception) -> bool:
    return isinstance(error, APIStatusError) and error.status_code >= HTTPStatus.BAD_REQUEST


def get_output(response: Message, call: ModelCall) -> QuestionClass | ModelAnswer | None:
    text = "".join(block.text for block in response.content if block.type == "text")

    try:
        return call.output_type.model_validate_json(text)
    # A cut off or an empty reply is invalid too. The error text repeats it, so only the type is
    # logged.
    except ValidationError as error:
        logger.warning(MODEL_FAILURE_LOG, type(error).__name__)
        return None


def get_call_result(response: Message, call: ModelCall) -> ModelCallResult:
    usage = response.usage
    cost_step = get_cost_step(call.step, call.model, usage.input_tokens, usage.output_tokens)

    if response.stop_reason == REFUSAL_STOP_REASON:
        return ModelCallResult(output=None, problem=WarningCode.REFUSED, cost_steps=[cost_step])

    output = get_output(response, call)
    problem = None if output else WarningCode.AI_UNAVAILABLE

    return ModelCallResult(output=output, problem=problem, cost_steps=[cost_step])


# The model writes {"answer": "...", "charts": [...]} piece by piece. This reads the answer from
# the part that has already arrived. An unfinished escape such as "\u04" waits for its end.
def get_partial_answer(json_text: str) -> str:
    try:
        reply = from_json(json_text.encode(), partial_mode="trailing-strings")
    # There is no JSON yet. The whole reply is checked at the end.
    except ValueError:
        return ""

    return reply.get("answer", "").lstrip()


async def write_new_text(stream: AsyncMessageStream, write_text: Callable[[str], None]) -> None:
    json_text = ""
    written_text = ""

    async for piece in stream.text_stream:
        json_text += piece
        answer = get_partial_answer(json_text)
        new_text = answer.removeprefix(written_text)

        if new_text:
            write_text(new_text)
            written_text = answer


# The only place that calls the model. It never raises: a problem is a part of the result.
# `write_text` gets the pieces of the answer while the model writes it.
async def call_model(
    client: AsyncAnthropic,
    call: ModelCall,
    message: str,
    write_text: Callable[[str], None] | None = None,
) -> ModelCallResult:
    try:
        model_stream = client.messages.stream(
            model=call.model,
            max_tokens=call.max_tokens,
            timeout=call.timeout,
            thinking=call.thinking,
            system=call.prompt,
            messages=[{"role": "user", "content": message}],
            output_config=get_output_config(call),
        )

        async with asyncio.timeout(call.timeout), model_stream as stream:
            if write_text:
                await write_new_text(stream, write_text)

            response = await stream.get_final_message()

        return get_call_result(response, call)
    # The error holds the request with the key and the message, so only the type is logged.
    except Exception as error:
        logger.warning(MODEL_FAILURE_LOG, type(error).__name__)

        return ModelCallResult(
            output=None,
            problem=WarningCode.AI_UNAVAILABLE,
            cost_steps=[],
            is_cost_unknown=not get_is_rejected(error),
        )
