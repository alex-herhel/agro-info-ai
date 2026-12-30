from enum import StrEnum

from ..common.constants import ChartMetric

# From 0 to 100: how sure the model must be that the question is about farming on the plot.
MIN_AGRO_SCORE = 50

# Shown when the weather has arrived but the model gave no answer.
DEFAULT_CHARTS = [ChartMetric.TEMPERATURE, ChartMetric.PRECIPITATION, ChartMetric.FROST_DAYS]


# What LangGraph sends while the graph runs. The values are its names.
class StreamMode(StrEnum):
    # What a step writes with stream_writer: its name and the pieces of the answer.
    PROGRESS = "custom"
    # The whole state after each step. The last one is the final state.
    STATE = "values"
