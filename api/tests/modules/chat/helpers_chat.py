from constants_chat import CHAT_URL
from constants_errors import PROBLEM_MEDIA_TYPE, SERVICE


def send_message(client, selection=None, message="Hello"):
    return client.post(CHAT_URL, json={"message": message, "selection": selection})


def get_selection(response):
    assert response.status_code == 200
    [block] = response.json()["blocks"]
    assert block["type"] == "selection"

    return block["selection"]


def check_problem(response, status):
    body = response.json()

    assert response.status_code == status
    assert response.headers["content-type"] == PROBLEM_MEDIA_TYPE
    assert body["status"] == status
    assert body["service"] == SERVICE
