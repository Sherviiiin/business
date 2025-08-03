from datetime import datetime
from pydantic import BaseModel, Field
from typing import Annotated
from bson import ObjectId

from app.domain.models.obect_id_model import ObjectIdPydanticAnnotation

class MediaBase(BaseModel):
    filename: str
    content_type: str
    size: int
    metadata: dict = {}

    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class MediaDB(MediaBase):
    mongo_id: Annotated[ObjectId, ObjectIdPydanticAnnotation] = None
    upload_date: datetime = Field(default_factory=datetime.utcnow)
    user_id: str
    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class MediaGridFSModel(MediaDB):
    storage_id: Annotated[ObjectId, ObjectIdPydanticAnnotation]


    class Config:
        from_attributes = True
        json_encoders = {ObjectId: str, datetime: lambda v: v.isoformat()}
        arbitrary_types_allowed = True