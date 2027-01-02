from langgraph.runtime import Runtime

from ..common.constants import ChartMetric, StepName, WarningCode
from ..llm_connect.client import call_model
from ..llm_connect.constants import MAX_CHARTS, QuestionCategory
from ..llm_connect.messages import get_answer_message, get_classify_message
from ..llm_connect.models import ANSWER_CALL, CLASSIFY_CALL
from ..llm_connect.schemas import ModelCallResult, QuestionClass
from ..mcp_client.climate import get_plot_climate
from .constants import DEFAULT_CHARTS, MIN_AGRO_SCORE
from .state import ChatContext, ChatState


def get_result_state(result: ModelCallResult) -> ChatState:
    return {
        "problem": result.problem,
        "cost_steps": result.cost_steps,
        "is_cost_unknown": result.is_cost_unknown,
    }


def get_is_agro_question(question_class: QuestionClass) -> bool:
    is_agro = question_class.category == QuestionCategory.AGRO_QUESTION

    return is_agro and question_class.score >= MIN_AGRO_SCORE


async def classify(state: ChatState, runtime: Runtime[ChatContext]) -> ChatState:
    runtime.stream_writer(StepName.CLASSIFY)

    message = get_classify_message(state["question"])
    result = await call_model(runtime.context.client, CLASSIFY_CALL, message)
    new_state = get_result_state(result)

    if result.output and not get_is_agro_question(result.output):
        new_state["problem"] = WarningCode.OFF_TOPIC

    return new_state


async def fetch_weather(state: ChatState, runtime: Runtime[ChatContext]) -> ChatState:
    runtime.stream_writer(StepName.FETCH_WEATHER)

    climate = await get_plot_climate(runtime.context.plot)

    if climate is None:
        return {"problem": WarningCode.WEATHER_UNAVAILABLE}

    return {"climate": climate, "charts": DEFAULT_CHARTS}


def get_shown_charts(charts: list[ChartMetric]) -> list[ChartMetric]:
    # A dictionary keeps the order and has no repeated keys.
    unique_charts = list(dict.fromkeys(charts))

    return unique_charts[:MAX_CHARTS]


async def write_answer(state: ChatState, runtime: Runtime[ChatContext]) -> ChatState:
    runtime.stream_writer(StepName.WRITE_ANSWER)

    message = get_answer_message(state["question"], state["language"], state["climate"])
    result = await call_model(runtime.context.client, ANSWER_CALL, message, runtime.stream_writer)
    new_state = get_result_state(result)

    if result.output:
        new_state["answer"] = result.output.answer
        new_state["charts"] = get_shown_charts(result.output.charts)

    return new_state
