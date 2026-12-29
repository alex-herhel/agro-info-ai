from constants_chat import CHAT_URL
from constants_errors import PROBLEM_MEDIA_TYPE, SERVICE


def send_message(client, selection=None, message="Hello"):
    return client.post(CHAT_URL, json={"message": message, "selection": selection})


def get_blocks(response):
    assert response.status_code == 200

    return response.json()["blocks"]


def get_selection(response):
    block = get_blocks(response)[0]
    assert block["type"] == "selection"

    return block["selection"]


def get_metrics(response):
    return [block["metric"] for block in get_blocks(response) if block["type"] == "chart"]


def get_warnings(response):
    return [block["code"] for block in get_blocks(response) if block["type"] == "warning"]


def check_problem(response, status):
    body = response.json()

    assert response.status_code == status
    assert response.headers["content-type"] == PROBLEM_MEDIA_TYPE
    assert body["status"] == status
    assert body["service"] == SERVICE
