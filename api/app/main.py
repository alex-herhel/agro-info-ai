from fastapi import FastAPI

from .common.constants import API_PREFIX, APP_TITLE
from .common.handlers import register_error_handlers
from .common.utils import update_library_log_levels, update_openapi_error_media_type
from .modules.chat.routers import api_router


def create_app() -> FastAPI:
    update_library_log_levels()

    app = FastAPI(title=APP_TITLE)

    register_error_handlers(app)
    update_openapi_error_media_type(app)

    app.include_router(api_router.router, prefix=API_PREFIX)

    return app
