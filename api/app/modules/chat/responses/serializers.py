from ....common.models import Climate, ClimateMetric
from ..schemas.api import (
    Center,
    ChartBlock,
    ChartSeries,
    ChatResponse,
    OblastSelection,
    PlotSelection,
    SelectedOblast,
    SelectedPlot,
    SelectionBlock,
    WarningBlock,
)
from ..schemas.constants import ChartMetric, WarningCode
from ..services import selection as selection_service


def get_selected_plot(plot: PlotSelection) -> SelectedPlot:
    longitude, latitude = selection_service.get_plot_center(plot.points)
    center = Center(latitude=latitude, longitude=longitude)

    return SelectedPlot(kind="plot", point_count=len(plot.points), center=center)


def get_selected_area(
    selection: PlotSelection | OblastSelection | None,
) -> SelectedPlot | SelectedOblast | None:
    if selection is None:
        return None

    if selection.kind == "plot":
        return get_selected_plot(selection)

    return SelectedOblast(kind="oblast", code=selection.code)


def get_warning_block(code: WarningCode) -> WarningBlock:
    return WarningBlock(type="warning", code=code)


def get_area_warnings(selection: PlotSelection | OblastSelection) -> list[WarningBlock]:
    if selection.kind == "oblast":
        return [get_warning_block(WarningCode.OBLAST_SINGLE_POINT)]

    if selection_service.get_is_large_plot(selection.points):
        return [get_warning_block(WarningCode.LARGE_PLOT)]

    return []


def get_chart_block(metric: ChartMetric, values: ClimateMetric, climate: Climate) -> ChartBlock:
    series = ChartSeries(
        from_year=climate.from_year,
        to_year=climate.to_year,
        monthly=values.monthly,
        annual=values.annual,
    )

    return ChartBlock(type="chart", metric=metric, series=[series])


def get_chart_blocks(climate: Climate) -> list[ChartBlock]:
    return [
        get_chart_block(ChartMetric.TEMPERATURE, climate.temperature, climate),
        get_chart_block(ChartMetric.PRECIPITATION, climate.precipitation, climate),
        get_chart_block(ChartMetric.FROST_DAYS, climate.frost_days, climate),
    ]


def get_chat_response(
    selection: PlotSelection | OblastSelection | None, climate: Climate | None
) -> ChatResponse:
    selected_area = get_selected_area(selection)
    selection_block = SelectionBlock(type="selection", selection=selected_area)

    if selection is None:
        return ChatResponse(blocks=[selection_block])

    if climate is None:
        warning = get_warning_block(WarningCode.WEATHER_UNAVAILABLE)
        return ChatResponse(blocks=[selection_block, warning])

    charts = get_chart_blocks(climate)
    warnings = get_area_warnings(selection)

    return ChatResponse(blocks=[selection_block, *charts, *warnings])
