from pydantic import BaseModel, Field
from pydantic.json_schema import SkipJsonSchema


class InvalidField(BaseModel):
    field: str
    detail: str


class ErrorResponse(BaseModel):
    type: str
    title: str
    status: int
    detail: str
    service: str

    errors: list[InvalidField] | SkipJsonSchema[None] = Field(
        default=None, json_schema_extra=lambda schema: schema.pop("default", None)
    )
