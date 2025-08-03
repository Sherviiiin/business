from datetime import datetime
from typing import Annotated
from loguru import logger
from fastapi import Depends, HTTPException, status

from app.core.services.otp_service import OTPService
from app.core.services.hash_service import HashService
from app.infrastructure.repositories.UserReposeitory import UserRepository
from app.domain.models.user import  OTPVerification, ResendOTPSchema, UserBase, UserBaseRegister, UserCreateResponse 

class Register_Service:
    def __init__(
        self,
        user_repository: Annotated[UserRepository, Depends()],
        otp_service: Annotated[OTPService, Depends()],
        hash_service: Annotated[HashService, Depends()]
    ) -> None:
        self.user_repository = user_repository
        self.otp_service = otp_service
        self.hash_service = hash_service

    async def register_user(self, user: UserBase) -> UserCreateResponse:
        
        existing_user = self.user_repository.get_user_by_email(user.email)

        if existing_user:
            logger.error(f"Email already registered: {user.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered"
            )
        
        try:
            otp = self.otp_service.generate_otp(user.email)

            otp_verification = OTPVerification(email=user.email, otp=otp)
            self.otp_service.send_otp(otp_verification)

            self.user_repository.create_user(user)

            logger.info(f"User created: {user.email} OTP: {otp}")
            return UserCreateResponse(
                email=user.email,
                otp=otp,
                message="User created successfully, OTP sent to email",
                
            )
        except Exception as e:
            logger.error(f"Failed to send OTP: {str(e)}")
            raise HTTPException(
                status_code=500,
                detail=f"Failed to send OTP: {str(e)}",
            )

    def verify_user(self, otp_verification: OTPVerification):
        if self.otp_service.validate_otp(otp_verification):
            user = self.user_repository.get_user_by_email(otp_verification.email)
            user.is_verified = True
            self.user_repository.update_user(user.id, user)
            logger.info(f"User verified: {otp_verification.email}")
            return {
                "message": "User verified successfully",
                "verify": True
            }
        else:
            logger.error(f"Invalid OTP: {otp_verification.otp}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid OTP",
            )
    
    def set_user_credentials(self, user:UserBaseRegister):
        current_user = self.user_repository.get_user_by_email(user.email)
        if not current_user:
            logger.error(f"User not found: {user.email}")
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )
        if not current_user.is_verified:
            logger.error(f"User not verified: {user.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="User not verified",
            )
        hashed_password = self.hash_service.hash_password(user.password)
        current_user.name = user.name
        current_user.password = hashed_password
        self.user_repository.update_user(current_user.id, current_user)
        logger.info(f"User credentials set: {user.email}")
        return {"email":user.email,"message": "User credentials set successfully"}
 
    
    def resend_otp(self, resend_otp_schema: ResendOTPSchema) -> UserCreateResponse:
        email = resend_otp_schema.email
        user_mysql = self.user_repository.get_user_by_email(email)
        user_redis = self.otp_service.redis_client.get(email)
        
         
        if not user_mysql:
            logger.error(f"User not found: {email}")
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found.please register",
            )
        
        if user_mysql.is_verified:
            logger.error(f"User is verified: {email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="User is verified.",
            )
        
        if user_redis:
            logger.error(f"OTP already sent: {email}")  
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="OTP already sent",
            )
 
        otp = self.otp_service.generate_otp(email)
        otp_verification = OTPVerification(email=email, otp=otp)
        self.otp_service.send_otp(otp_verification)
        logger.info(f"OTP sent: {email} OTP: {otp}")
        return  UserCreateResponse(
                email=email,
                otp=otp,
                message="OTP sent successfully",
                
            )
