from typing import Annotated, Dict, Union
from uuid import UUID
from fastapi import Depends
from loguru import logger
from sqlmodel import Session, select

from app.domain.models.user import User, UserBase
from app.infrastructure.db.db_connection import get_db

class UserRepository:
    def __init__(self, db: Annotated[Session, Depends(get_db)]):
        self.db = db
    
    def create_user(self, user: UserBase):
        new__user = User(**user.model_dump())
        self.db.add(new__user)
        self.db.commit()
        self.db.refresh(new__user)
        logger.info(f"User created: {new__user}")
        return user
    
    def update_user(self, user_id: int, updated_user: Union[Dict, User]) -> User:
        
        user_query = select(User).where(User.id == user_id)
        db_user = self.db.exec(user_query).one()
        if isinstance(updated_user, User):
            updated_user = updated_user.model_dump()  # or updated_user.dict() based on implementation
        for key, value in updated_user.items():
            setattr(db_user, key, value)
        self.db.add(db_user)
        self.db.commit()
        self.db.refresh(db_user)
        logger.info(f"User updated: {db_user}")
        return db_user

    def delete_user(self, user_id: int):
        user_query = select(User).where(User.id == user_id)
        db_user = self.db.exec(user_query).one()
        db_user.is_active = False
        self.db.commit()
        logger.info(f"User deleted: {db_user}")
        return db_user

    def get_user_by_email(self, email: str):
        query = select(User).where(User.email == email)
        result = self.db.exec(query)
        return result.one_or_none()

    def get_user_by_id(self, user_id: UUID):
        query = select(User).where(User.id == user_id)
        result = self.db.exec(query)
        return result.one_or_none()

