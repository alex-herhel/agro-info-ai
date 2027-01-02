MCP_URL_VARIABLE = "AGRO_INFO_MCP_URL"
DEFAULT_MCP_URL = "http://127.0.0.1:8002/mcp"
CLIMATE_TOOL = "get_climate"
CLIMATE_FAILURE_LOG = "The climate server did not answer: %s"

# In seconds. Longer than the 20 seconds the MCP server waits for Open-Meteo. How it fits with the
# other time limits is in llm_connect/constants.py.
WEATHER_TIMEOUT = 21.5
