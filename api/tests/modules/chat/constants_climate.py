import httpx

# The center of PLOT from constants_chat.py, as Open-Meteo gets it.
ROUNDED_LATITUDE = 49.6
ROUNDED_LONGITUDE = 31.5

SENT_PARAMS = {
    "daily",
    "timezone",
    "models",
    "latitude",
    "longitude",
    "start_date",
    "end_date",
}

METRICS = ["temperature", "precipitation", "frost_days"]

NEAR_PLOT = {"kind": "plot", "points": [[31.49, 49.61], [31.52, 49.61], [31.52, 49.60]]}
WIDE_PLOT = {"kind": "plot", "points": [[31.0, 49.60], [31.4, 49.60], [31.4, 49.59]]}
TALL_PLOT = {"kind": "plot", "points": [[31.0, 49.60], [31.01, 49.60], [31.01, 49.40]]}

UNUSED_MCP_URL = "http://127.0.0.1:9/mcp"

POINT_URL = f"https://made-up.test/?latitude={ROUNDED_LATITUDE}&longitude={ROUNDED_LONGITUDE}"

WEATHER_FAILURES = [
    httpx.ReadTimeout(POINT_URL),
    httpx.ConnectError(POINT_URL),
    httpx.Response(400, text=POINT_URL),
    httpx.Response(429, text=POINT_URL),
    httpx.Response(500, text=POINT_URL),
    httpx.Response(200, text=POINT_URL),
    httpx.Response(200, json={"daily": {"time": [POINT_URL]}}),
]
