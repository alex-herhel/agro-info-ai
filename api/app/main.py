from fastapi import FastAPI

from .common.constants import API_PREFIX, APP_TITLE, OPENAPI_PATH
from .common.handlers import register_error_handlers
from .common.utils import update_library_log_levels, update_openapi_error_media_type
from .fastapi_chat_api import api_router
from .harness.settings import get_settings


def create_app() -> FastAPI:
    settings = get_settings()
    update_library_log_levels()

    # Without this address FastAPI also has no /docs and /redoc.
    openapi_url = OPENAPI_PATH if settings.has_docs else None
    app = FastAPI(title=APP_TITLE, openapi_url=openapi_url)

    register_error_handlers(app)
    update_openapi_error_media_type(app)

    app.include_router(api_router.router, prefix=API_PREFIX)

    return app
