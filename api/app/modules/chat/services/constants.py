from ..schemas.constants import OblastCode

MCP_URL_VARIABLE = "AGRO_INFO_MCP_URL"
DEFAULT_MCP_URL = "http://127.0.0.1:8002/mcp"
CLIMATE_TOOL = "get_climate"
# Longer than the server waits for Open-Meteo, shorter than the browser waits for the reply.
CLIMATE_TIMEOUT = 8.5
CLIMATE_FAILURE_LOG = "The climate server did not answer: %s"

LARGE_PLOT_KILOMETERS = 20
KILOMETERS_IN_DEGREE = 111.32

# Longitude first. One point stands for the whole oblast.
OBLAST_POINTS: dict[OblastCode, tuple[float, float]] = {
    OblastCode.VINNYTSIA: (28.69, 48.92),
    OblastCode.VOLYN: (24.87, 51.19),
    OblastCode.LUHANSK: (39.02, 48.99),
    OblastCode.DNIPROPETROVSK: (34.29, 48.16),
    OblastCode.DONETSK: (37.69, 47.97),
    OblastCode.ZHYTOMYR: (28.48, 50.64),
    OblastCode.ZAKARPATTIA: (23.48, 48.37),
    OblastCode.ZAPORIZHZHIA: (35.77, 47.17),
    OblastCode.IVANO_FRANKIVSK: (24.62, 48.7),
    OblastCode.KYIV_CITY: (30.52, 50.45),
    OblastCode.KYIV: (30.2, 49.96),
    OblastCode.KIROVOHRAD: (32.16, 48.41),
    OblastCode.SEVASTOPOL_CITY: (33.7, 44.6),
    OblastCode.CRIMEA: (34.42, 45.25),
    OblastCode.LVIV: (23.9, 49.72),
    OblastCode.MYKOLAIV: (31.75, 47.3),
    OblastCode.ODESA: (30.51, 46.83),
    OblastCode.POLTAVA: (33.78, 49.73),
    OblastCode.RIVNE: (26.62, 51.08),
    OblastCode.SUMY: (33.8, 51.02),
    OblastCode.TERNOPIL: (25.65, 49.4),
    OblastCode.KHARKIV: (36.5, 49.58),
    OblastCode.KHERSON: (33.59, 46.8),
    OblastCode.KHMELNYTSKYI: (26.93, 49.51),
    OblastCode.CHERKASY: (31.53, 49.34),
    OblastCode.CHERNIHIV: (32, 51.36),
    OblastCode.CHERNIVTSI: (25.98, 48.27),
}
