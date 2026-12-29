from constants_chat import CHAT_URL, OPENAPI_URL
from constants_errors import PROBLEM_MEDIA_TYPE


def test_openapi_describes_only_the_chat_endpoint(client):
    paths = client.get(OPENAPI_URL).json()["paths"]

    assert {path: list(methods) for path, methods in paths.items()} == {CHAT_URL: ["post"]}


def test_openapi_describes_errors_as_problems(client):
    operation = client.get(OPENAPI_URL).json()["paths"][CHAT_URL]["post"]

    assert list(operation["responses"]["422"]["content"]) == [PROBLEM_MEDIA_TYPE]
