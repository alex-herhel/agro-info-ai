import pytest
from constants_chat import (
    MAX_MESSAGE_LENGTH,
    MAX_POINT,
    MAX_POINT_COUNT,
    MIN_POINT,
    OBLAST_CODES,
    PLOT,
)
from helpers_chat import get_selection, send_message


def test_plot_returns_point_count_and_center(client):
    selection = get_selection(send_message(client, PLOT))

    assert selection["kind"] == "plot"
    assert selection["point_count"] == 3
    assert selection["center"] == pytest.approx({"latitude": 49.595, "longitude": 31.51})


def test_plot_can_use_the_edges_of_ukraine_and_the_largest_point_count(client):
    points = [MIN_POINT, MAX_POINT] * (MAX_POINT_COUNT // 2)

    selection = get_selection(send_message(client, {"kind": "plot", "points": points}))

    assert selection["point_count"] == MAX_POINT_COUNT


@pytest.mark.parametrize("code", OBLAST_CODES)
def test_oblast_returns_its_code(client, code):
    selection = {"kind": "oblast", "code": code}

    assert get_selection(send_message(client, selection)) == selection


def test_no_selection_returns_null(client):
    assert get_selection(send_message(client, None)) is None


@pytest.mark.parametrize("message", ["a", "  a  ", f" {'a' * MAX_MESSAGE_LENGTH} "])
def test_message_length_is_checked_without_outer_spaces(client, message):
    assert send_message(client, message=message).status_code == 200
