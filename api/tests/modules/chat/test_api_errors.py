import logging

import pytest
from constants_chat import CHAT_URL, PLOT, POINTS, SECRET, UNKNOWN_URL
from constants_climate import ROUNDED_LATITUDE, ROUNDED_LONGITUDE, WEATHER_FAILURES
from constants_errors import (
    BROKEN_BODIES,
    INVALID_MESSAGES,
    INVALID_POINTS,
    INVALID_SELECTIONS,
    JSON_HEADERS,
    NON_FINITE_NUMBERS,
)
from fastapi.testclient import TestClient
from helpers_chat import check_problem, get_warnings, send_message

from app.main import create_app
from app.mcp_server import climate
from app.modules.chat.services import selection as selection_service


def raise_unexpected_error(*args):
    raise RuntimeError(SECRET)


@pytest.mark.parametrize("message", INVALID_MESSAGES)
def test_invalid_message_is_refused(client, message):
    response = send_message(client, message=message)

    check_problem(response, 422)
    assert SECRET not in response.text


@pytest.mark.parametrize("selection", INVALID_SELECTIONS)
def test_invalid_selection_is_refused_without_repeating_it(client, selection):
    response = send_message(client, selection)

    check_problem(response, 422)
    assert SECRET not in response.text


@pytest.mark.parametrize("point", INVALID_POINTS)
def test_invalid_point_is_refused(client, point):
    response = send_message(client, {"kind": "plot", "points": [*POINTS, point]})

    check_problem(response, 422)


@pytest.mark.parametrize("number", NON_FINITE_NUMBERS)
def test_non_finite_number_is_refused(client, number):
    points = f"[[31.5, 49.6], [31.6, 49.6], [{number}, 49.6]]"
    body = f'{{"message": "Hello", "selection": {{"kind": "plot", "points": {points}}}}}'

    response = client.post(CHAT_URL, content=body, headers=JSON_HEADERS)

    check_problem(response, 422)
    assert response.json()["errors"][0]["field"].endswith("points.2.0")


@pytest.mark.parametrize("body", [{"message": "Hello"}, {"selection": None}])
def test_missing_field_is_named(client, body):
    response = client.post(CHAT_URL, json=body)

    check_problem(response, 422)
    assert response.json()["errors"][0]["detail"] == "This field is required."


def test_unknown_field_is_refused_without_repeating_it(client):
    body = {"message": "Hello", "selection": None, SECRET: SECRET}

    response = client.post(CHAT_URL, json=body)

    check_problem(response, 422)
    assert SECRET not in response.text


@pytest.mark.parametrize("body", BROKEN_BODIES)
def test_broken_body_is_refused_without_repeating_it(client, body):
    response = client.post(CHAT_URL, content=body, headers=JSON_HEADERS)

    check_problem(response, 422)
    assert SECRET not in response.text


def test_unknown_url_and_method_are_problems(client):
    check_problem(client.get(UNKNOWN_URL), 404)
    check_problem(client.get(CHAT_URL), 405)


def test_unexpected_failure_has_no_details(client, monkeypatch):
    monkeypatch.setattr(selection_service, "get_plot_center", raise_unexpected_error)

    response = send_message(client, PLOT)

    check_problem(response, 500)
    assert SECRET not in response.text


def test_unexpected_failure_is_logged_without_its_message(monkeypatch, caplog):
    monkeypatch.setattr(selection_service, "get_plot_center", raise_unexpected_error)
    client = TestClient(create_app())

    response = send_message(client, PLOT)

    check_problem(response, 500)
    assert "RuntimeError" in caplog.text
    assert SECRET not in caplog.text


def test_message_and_coordinates_are_not_logged(client, caplog, capfd):
    caplog.set_level(logging.DEBUG)

    send_message(client, PLOT, message=SECRET)
    send_message(client, {"kind": SECRET}, message=SECRET)

    output = caplog.text + "".join(capfd.readouterr())
    assert SECRET not in output
    assert str(POINTS[0][0]) not in output


@pytest.mark.parametrize("failure", WEATHER_FAILURES)
def test_weather_failure_is_logged_without_the_point(client, open_meteo, caplog, capfd, failure):
    caplog.set_level(logging.DEBUG)
    open_meteo.failure = failure

    response = send_message(client, PLOT, message=SECRET)

    output = caplog.text + "".join(capfd.readouterr())
    assert get_warnings(response) == ["weather_unavailable"]
    assert "The Open-Meteo request failed" in output
    assert SECRET not in output
    assert str(ROUNDED_LATITUDE) not in output
    assert str(ROUNDED_LONGITUDE) not in output


def test_unexpected_climate_failure_is_logged_without_the_point(client, monkeypatch, caplog):
    caplog.set_level(logging.DEBUG)
    monkeypatch.setattr(climate, "get_climate_metrics", raise_unexpected_error)

    response = send_message(client, PLOT)

    assert get_warnings(response) == ["weather_unavailable"]
    assert "RuntimeError" in caplog.text
    assert SECRET not in caplog.text
    assert str(ROUNDED_LATITUDE) not in caplog.text
