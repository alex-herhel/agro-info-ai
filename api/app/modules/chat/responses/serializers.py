from ..schemas.api import (
    Center,
    ChatResponse,
    OblastSelection,
    PlotSelection,
    SelectedOblast,
    SelectedPlot,
    SelectionBlock,
)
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


def get_chat_response(selection: PlotSelection | OblastSelection | None) -> ChatResponse:
    selected_area = get_selected_area(selection)
    block = SelectionBlock(type="selection", selection=selected_area)

    return ChatResponse(blocks=[block])
