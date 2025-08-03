from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class TokenDataSchema(BaseModel):
    id: str
    name: str
    email: str
    created_at: Optional[datetime]
    updated_at: Optional[datetime]
    is_verified: bool

    class Config:
        from_attributes = True