from datetime import timedelta
from typing import Annotated
from loguru import logger
import httpx
import tenacity
from fastapi import HTTPException, status
from tenacity import retry, stop_after_attempt, wait_fixed
from aiobreaker import CircuitBreaker

breaker = CircuitBreaker(fail_max=3, timeout_duration=timedelta(seconds=60))


class HTTPClient:
    def __init__(self):
        self.base_url = f"http://iam:8000"  # Use Docker service name
        self.http_client = httpx.AsyncClient(base_url=self.base_url)

    async def get(self, url: str, headers: dict = None) -> httpx.Response:
        logger.info(f"Making GET request to {self.base_url}{url}")
        return await self._request("GET", url, headers=headers)

    @retry(stop=stop_after_attempt(3), wait=wait_fixed(2))
    @breaker
    async def _request(
        self, method: str, url: str, headers: dict = None, data: dict = None
    ) -> httpx.Response:
        async with httpx.AsyncClient(base_url=self.base_url) as client:
            try:
                response = await client.request(
                    method=method,
                    url=url,
                    headers=headers,
                    json=data,
                    timeout=10.0
                )
                response.raise_for_status()
                return response
            except httpx.HTTPStatusError as e:
                logger.error(f"HTTP {method} request failed: {str(e)}")
                raise HTTPException(
                    status_code=e.response.status_code,
                    detail=str(e)
                )

    async def __aenter__(self):
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        await self.http_client.aclose()