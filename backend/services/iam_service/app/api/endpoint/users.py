from typing import Annotated
from fastapi import APIRouter, Depends,status,Body
from fastapi.security import OAuth2PasswordRequestForm
from loguru import logger


from app.core.register_service import Register_Service
from app.domain.models.user import OTPVerification, ResendOTPSchema, User, UserBase, UserBaseLogin, UserBaseRegister, UserCreateResponse, UserUpdateResponse, verifyOTPResponse
from app.core.auth_service import AuthService , get_current_user
from app.domain.models.token import TokenSchema
from app.infrastructure.repositories.UserReposeitory import UserRepository


user_router = APIRouter()

@user_router.post(
    "/register",
    response_model=OTPVerification,
    status_code=status.HTTP_201_CREATED,
)
async def register(
    user: UserBaseRegister, register_service:Annotated[Register_Service,Depends()]#change UserBase to UserBaseRegister
):
    logger.info(f"Registering user with email: {user.email}")
    return await register_service.register_user(user)

@user_router.post(
    "/setCredentials",
    response_model=UserUpdateResponse,
    status_code=status.HTTP_201_CREATED,
)
async def set_credentials(
    user: UserBaseRegister, register_service: Annotated[Register_Service, Depends()]
):
    logger.info(f"Setting credentials for user with email: {user.email}")
    return register_service.set_user_credentials(user)

@user_router.post("/token", response_model=TokenSchema, status_code=status.HTTP_200_OK)
async def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    auth_service: Annotated[AuthService, Depends()],
) -> TokenSchema:
    
    logger.info(f"Authenticating user with email: {form_data.username}")
    return await auth_service.authenticate_user(
        UserBaseLogin(email=form_data.username, hash_password=form_data.password)
    )


@user_router.post(
    "/verifyOTP", response_model=verifyOTPResponse, status_code=status.HTTP_200_OK
)
async def verify_otp(
    verify_user_schema: OTPVerification,
    register_service: Annotated[Register_Service, Depends()],
) -> verifyOTPResponse:
    logger.info(f"Verifying OTP for user with email: {verify_user_schema.email}")
    return register_service.verify_user(verify_user_schema)



@user_router.post(
    "/resendOTP",
    response_model=UserCreateResponse,
    status_code=status.HTTP_200_OK,
)
async def resend_otp(
    resend_otp_schema: ResendOTPSchema,
    register_service: Annotated[Register_Service, Depends()],
) -> UserCreateResponse:
    logger.info(f"Resending OTP for user with email: {resend_otp_schema.email}")
    return register_service.resend_otp(resend_otp_schema)


@user_router.get("/Me", response_model=User, status_code=status.HTTP_200_OK)
async def read_users_me(current_user: User = Depends(get_current_user)) -> User:
    logger.info(f"Fetching user details for user with email: {current_user.email}")
    return current_user

@user_router.post("/SetAvatar", status_code=200)
async def set_avatar(
    avatar: dict = Body(...),
    current_user: User = Depends(get_current_user),
    user_repository: UserRepository = Depends()
):
    mongo_id = avatar.get("avatar")
    if not mongo_id:
        raise HTTPException(400, detail="No avatar id provided")
    user_repository.update_user(current_user.id, {"avatar": mongo_id})
    return {"result": True, "message": "Avatar updated"}