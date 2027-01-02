from datetime import UTC, datetime

TODAY = datetime(2026, 6, 15, 12, tzinfo=UTC)
TOMORROW = datetime(2026, 6, 16, 12, tzinfo=UTC)
NEXT_MONTH = datetime(2026, 7, 1, 12, tzinfo=UTC)

QUESTION = "Will wheat grow on my field?"
OFF_TOPIC_QUESTION = "Tell me a joke"

# The center is rounded to 49.6, 31.5.
PLOT = [[31.511, 49.613], [31.527, 49.613], [31.527, 49.601]]
LARGE_PLOT = [[31.0, 49.0], [32.0, 49.0], [32.0, 50.0]]
# Every coordinate of PLOT and of its rounded center starts with one of these.
COORDINATE_TEXTS = ["31.5", "49.6"]

# Addresses reserved for documentation.
ADDRESS = "192.0.2.1"
OTHER_ADDRESS = "192.0.2.2"

# The fake model reports 1000 input and 100 output tokens for each call:
# 1000 * $0.10 / 1,000,000 + 100 * $0.50 / 1,000,000.
CALL_USD = 0.00015
ANSWER_USD = 2 * CALL_USD

# One value for every day. None of them looks like a coordinate of PLOT.
DAILY_WEATHER = {
    "temperature_2m_mean": 10,
    "temperature_2m_min": 5,
    "temperature_2m_max": 20,
    "precipitation_sum": 2,
    "snow_depth_mean": 0,
    "soil_moisture_0_to_7cm_mean": 0.25,
}
