from fastapi import APIRouter

from ..responses.serializers import get_chat_response
from ..schemas.api import ChatRequest, ChatResponse
from ..services import climate as climate_service
from .constants import CHAT_ERROR_RESPONSES

router = APIRouter(tags=["chat"])


@router.post("/chat", responses=CHAT_ERROR_RESPONSES)
async def create_chat_reply(body: ChatRequest) -> ChatResponse:
    selection = body.selection
    climate = await climate_service.get_climate(selection) if selection else None

    return get_chat_response(selection, climate)
