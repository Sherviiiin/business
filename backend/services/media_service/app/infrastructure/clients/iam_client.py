from typing import Annotated
from loguru import logger
from fastapi import Depends, HTTPException, status, Request
from app.config import get_settings, Settings
from app.domain.schemas.token_schema import TokenDataSchema
from app.infrastructure.clients.http_client import HTTPClient


class IAMClient:
    def __init__(
        self,
        http_client: Annotated[HTTPClient, Depends()],
    ):
        self.http_client = http_client

    async def validate_token(self, token: str) -> TokenDataSchema:
        headers = {"Authorization": f"Bearer {token}"}
        async with self.http_client as client:
            response = await client.get(
                f"/api/users/Me", headers=headers
            )
            response.raise_for_status()
            logger.info(f"Token {token} validated")
            return TokenDataSchema(**response.json())