import uuid

from datetime import datetime
from sqlmodel import SQLModel,Field


class UserBase(SQLModel):    
    email : str = Field(max_length=100,unique=True)    
   

class UserBaseRegister(UserBase):
    name : str = Field(max_length=100, nullable=True,default='')
    password : str = Field(max_length=100, nullable=True, default='')


class UserBaseLogin(UserBase):
    hash_password : str = Field(max_length=100)

class User(UserBaseRegister,table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True,index=True)
    is_active : bool = Field(default=True)
    is_verified : bool = Field(default=False)
    created_at : datetime = Field(default=datetime.now())
    updated_at : datetime = Field(default=datetime.now())
    avatar: str | None = Field(default=None, nullable=True)

class OTPVerification(SQLModel):
    email: str 
    otp: str

class UserCreateResponse(SQLModel):
    email: str
    otp: str
    message: str

class UserUpdateResponse(SQLModel):
    email: str
    message: str
    
class verifyOTPResponse(SQLModel):
    verify : bool
    message: str

class ResendOTPSchema(SQLModel):
    email: str