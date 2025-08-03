from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from loguru import logger
from app.api.endpoint import media
from app.logging_service.logging_config import configure_logger

configure_logger()

app = FastAPI(title="Media Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # فقط برای تست، بعدا محدود کن
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(media.media_router, prefix="/api/media", tags=["media"])

logger.info("Media Service Started")

@app.get("/")
async def root():
    return {"message": "Hello From Media Service !"}
