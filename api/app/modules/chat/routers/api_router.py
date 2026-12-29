from fastapi import APIRouter

from ..responses.serializers import get_chat_response
from ..schemas.api import ChatRequest, ChatResponse
from .constants import CHAT_ERROR_RESPONSES

router = APIRouter(tags=["chat"])


@router.post("/chat", responses=CHAT_ERROR_RESPONSES)
def create_chat_reply(body: ChatRequest) -> ChatResponse:
    return get_chat_response(body.selection)
