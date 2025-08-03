import random
from typing import Annotated
from fastapi import Depends
import smtplib
from email.mime.text import MIMEText

from app.infrastructure.db.redis_client import RedisClient
from app.domain.models.user import OTPVerification, UserBase
from app.config import get_settings

settings = get_settings()
 
class OTPService:
    def __init__(self,redis_client:Annotated[RedisClient,Depends()]):
        self.email =  settings.EMAIL_ADDRESS
        self.password = settings.EMAIL_PASSWORD
        self.redis_client = redis_client

    
    def generate_otp(self,user_email: UserBase) -> str:
        otp = str(random.randint(100000, 999999))
        self.redis_client.create(user_email, otp, ex=300)  # Expires in 5 minutes
        return otp

    
    def send_otp(self, otp_verification:OTPVerification) -> None:
        try:
            # Set up the email content
            subject = "Your OTP Code"
            body = f"Your OTP code is: {otp_verification.otp}. It is valid for 5 minutes."
            msg = MIMEText(body)
            msg['Subject'] = subject
            msg['From'] = self.email
            msg['To'] = otp_verification.email
            # Connect to Gmail's SMTP server
            with smtplib.SMTP('smtp.gmail.com', 587) as server:
                server.starttls()
                server.login(self.email, self.password)
                server.sendmail(self.email, otp_verification.email, msg.as_string())
        except Exception as e:
            print(f"Error sending email: {e}")
    
    def validate_otp(self, otp_verification:OTPVerification) -> bool:
        otp = self.redis_client.get(otp_verification.email)
        if not otp:
            return False
        
        return  otp == otp_verification.otp