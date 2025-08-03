from datetime import datetime, timedelta, timezone  
from typing import Annotated
from uuid import UUID
from fastapi import Depends, HTTPException , status
import jwt
from fastapi.security import OAuth2PasswordBearer
from loguru import logger


from app.core.services.hash_service import HashService
from app.domain.models.user import User, UserBaseLogin
from app.domain.models.token import TokenSchema
from app.infrastructure.repositories.UserReposeitory import UserRepository
from app.config import get_settings

settings = get_settings() 

SECRET_KEY = settings.SECRET_KEY
ALGORITHM = settings.ALGORITHM
ACCESS_TOKEN_EXPIRE_MINUTES =  settings.ACCESS_TOKEN_EXPIRE_MINUTES

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/users/token")

class AuthService:
    def __init__(
        self,
        hash_service: Annotated[HashService, Depends()],
        user_repository: Annotated[UserRepository, Depends()]
        ):
        self.hash_service = hash_service
        self.user_repository = user_repository
        
    async def authenticate_user(self,user:UserBaseLogin):
        current_user = self.user_repository.get_user_by_email(user.email)
        logger.info(f"Authenticating user: {current_user}")
        if not current_user:
            raise HTTPException(
                status_code= status.HTTP_400_BAD_REQUEST, detail="User does not exist"
            )
        
        if not current_user.is_verified:
            logger.error(f"User is not verified: {current_user}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, detail="User is not verified"
            )
            
        if not self.hash_service.verify_password(
            user.hash_password , current_user.password
        ):
            logger.error(f"User password is incorrect: {current_user}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        access_token = self.create_access_token(data={"sub": str(current_user.id), "role": "user"})

        logger.info(f"User authenticated: {current_user}")
        return TokenSchema(access_token=access_token, token_type="bearer")
        
    def create_access_token(self,data: dict):
        logger.info(f"Creating access token")
        to_encode = data.copy()
        expire = datetime.now(timezone.utc) + timedelta(int(ACCESS_TOKEN_EXPIRE_MINUTES))
 
        to_encode.update({"exp": expire, "role": "user"})
        encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt

    
async def get_current_user(
    token: Annotated[str, Depends(oauth2_scheme)],
    user_repository: Annotated[UserRepository, Depends()]
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    logger.info(f"Validating token: {token}")
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )
        user_id: str = payload.get("sub")
        user_id = UUID(user_id)
        user = user_repository.get_user_by_id(user_id)
        if user_id is None:
            logger.error(f"User not found: {user_id}")
            raise credentials_exception
    except jwt.PyJWTError:
        logger.error(f"Invalid token: {token}")
        raise credentials_exception

    logger.info(f"User found: {user}")
    return user
