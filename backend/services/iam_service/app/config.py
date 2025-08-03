from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=None,  # Disable .env file loading
        case_sensitive=True
    )
    DATABASE_URL: str
    REDIS_URL: str
    EMAIL_ADDRESS: str
    EMAIL_PASSWORD: str
    SECRET_KEY: str = None   
    ALGORITHM: str = None   
    ACCESS_TOKEN_EXPIRE_MINUTES: int
 

@lru_cache
def get_settings():
    return Settings()
