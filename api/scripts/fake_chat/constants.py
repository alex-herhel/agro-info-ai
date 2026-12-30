FAKE_KEY = "fake-key"
FAKE_SALT = "fake-salt"
FAKE_MCP_URL = "http://127.0.0.1:8012/mcp"

TEMPORARY_FOLDER_PREFIX = "agro-info-fake-chat-"
USAGE_FILE_NAME = "fake-usage.sqlite3"

# A question with this word is classified as off topic.
OFF_TOPIC_WORD = "joke"

AGRO_CLASS = {"category": "AGRO_QUESTION", "score": 95}
OFF_TOPIC_CLASS = {"category": "NO_RELATED_QUESTION", "score": 5}
FAKE_ANSWER = {
    "answer": "This is a canned answer of the fake model. The charts show the real weather.",
    "charts": ["temperature", "precipitation", "frost_days"],
}

INPUT_TOKENS = 1000
OUTPUT_TOKENS = 100

EVENT_STREAM_HEADERS = {"content-type": "text/event-stream"}
PIECE_LENGTH = 12
PIECE_DELAY = 0.05
