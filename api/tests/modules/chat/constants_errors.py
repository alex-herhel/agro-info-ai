from constants_chat import MAX_POINT_COUNT, OBLAST, PLOT, POINTS, SECRET

PROBLEM_MEDIA_TYPE = "application/problem+json"
SERVICE = "agro-info-ai"
JSON_HEADERS = {"content-type": "application/json"}

INVALID_MESSAGES = ["", "   ", "a" * 4001, None, 5, [SECRET]]

INVALID_POINTS = [
    [21.0, 49.60],
    [40.3, 49.60],
    [31.50, 44.0],
    [31.50, 53.0],
    [49.60, 31.50],
    [31.50],
    [31.50, 49.60, 100],
    ["31.50", 49.60],
    [True, 49.60],
    [None, 49.60],
    {"longitude": 31.50, "latitude": 49.60},
]

INVALID_SELECTIONS = [
    {},
    SECRET,
    [],
    {"kind": SECRET},
    {"points": POINTS},
    {"kind": "plot"},
    {"kind": "plot", "points": []},
    {"kind": "plot", "points": POINTS[:2]},
    {"kind": "plot", "points": [POINTS[0]] * (MAX_POINT_COUNT + 1)},
    {"kind": "plot", "code": "UA-51"},
    {"kind": "oblast"},
    {"kind": "oblast", "code": ""},
    {"kind": "oblast", "code": "UA-99"},
    {"kind": "oblast", "code": SECRET},
    {"kind": "oblast", "points": POINTS},
    PLOT | {"code": "UA-51"},
    OBLAST | {SECRET: SECRET},
]

NON_FINITE_NUMBERS = ["NaN", "Infinity", "-Infinity", "1e999"]

BROKEN_BODIES = ["", SECRET, f'{{"message": "{SECRET}"', f'["{SECRET}"]', "null"]
