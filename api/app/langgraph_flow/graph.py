from collections.abc import AsyncIterator

from langgraph.graph import END, START, StateGraph
from langgraph.graph.state import CompiledStateGraph
from langsmith import tracing_context

from ..common.constants import Language, StepName
from ..harness.schemas import Reply
from ..llm_connect.client import create_ai_client
from ..llm_connect.coordinates import get_message_without_coordinates
from .constants import StreamMode
from .state import ChatContext, ChatState
from .steps import classify, fetch_weather, write_answer


def get_has_problem(state: ChatState) -> bool:
    return state["problem"] is not None


# classify -> fetch_weather -> write_answer. After a problem the graph stops.
def create_chat_graph() -> CompiledStateGraph:
    graph = StateGraph(ChatState, context_schema=ChatContext)

    graph.add_node(StepName.CLASSIFY, classify)
    graph.add_node(StepName.FETCH_WEATHER, fetch_weather)
    graph.add_node(StepName.WRITE_ANSWER, write_answer)

    graph.add_edge(START, StepName.CLASSIFY)
    graph.add_conditional_edges(
        StepName.CLASSIFY, get_has_problem, {True: END, False: StepName.FETCH_WEATHER}
    )
    graph.add_conditional_edges(
        StepName.FETCH_WEATHER, get_has_problem, {True: END, False: StepName.WRITE_ANSWER}
    )
    graph.add_edge(StepName.WRITE_ANSWER, END)

    return graph.compile()


chat_graph = create_chat_graph()


# Yields each step when it starts, the pieces of the answer, and the reply so far after each step.
# The last one is the whole reply.
async def stream_answer(
    message: str, language: Language, plot: list[tuple[float, float]], api_key: str
) -> AsyncIterator[StepName | str | Reply]:
    first_state: ChatState = {
        "question": get_message_without_coordinates(message),
        "language": language,
    }

    # LangSmith would send the whole state to its service if its environment variables were set.
    with tracing_context(enabled=False):
        async with create_ai_client(api_key) as client:
            context = ChatContext(client=client, plot=plot)
            stream = chat_graph.astream(
                first_state, context=context, stream_mode=[StreamMode.PROGRESS, StreamMode.STATE]
            )

            async for mode, data in stream:
                if mode == StreamMode.PROGRESS:
                    yield data
                else:
                    # Reply takes only its own fields from the state.
                    yield Reply.model_validate(data)
