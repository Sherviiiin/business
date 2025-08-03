from datetime import datetime
from typing import Annotated

from bson import ObjectId
from pydantic import BaseModel, Field

from app.domain.models.media_model import MediaDB 
from app.domain.models.obect_id_model import ObjectIdPydanticAnnotation


class MediaSchema(MediaDB):
    message: str

    class Config:
        from_attributes = True
        json_encoders = {ObjectId: str, datetime: lambda v: v.isoformat()}
        arbitrary_types_allowed = True


class MediaGetSchema(BaseModel):
    mongo_id: Annotated[ObjectId, ObjectIdPydanticAnnotation]