from passlib.context import CryptContext
from passlib.exc import UnknownHashError

pwd_context = CryptContext(
    schemes=["bcrypt", "sha256_crypt"],  # Added 'sha256_crypt'
    deprecated="auto"
)

class HashService:
    
    def hash_password(self,password: str) -> str:
        return pwd_context.hash(password)

    def verify_password(self,plain_password: str, hashed_password: str) -> bool:
        try:
            return pwd_context.verify(plain_password, hashed_password)
        except UnknownHashError:
            # Handle unknown hash
            return False