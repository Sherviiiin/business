

import os
import sys

from loguru import logger


def configure_logger():
    # Ensure log directory exists
    os.makedirs("logs", exist_ok=True)

    # Remove default logger
    logger.remove()

    # JSON serialization config with timezone
    json_logging_format = {
        "rotation": "10 MB",
        "retention": "10 days",
        "serialize": True,
        "enqueue": True,
        "encoding": "utf-8"
    }

    # Add file logging for JSON logs
    logger.add("logs/media_service_info.log", level="INFO", **json_logging_format)
    logger.add("logs/media_service_error.log", level="ERROR", **json_logging_format)

    # Custom log format with timezone and milliseconds
    log_format = "<green>{time:YYYY-MM-DD HH:mm:ss.SSS}</green> | <level>{level: <8}</level> | <cyan>{name}</cyan>:" \
                 "<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>"

    # Add console logging with UTC timezone
    logger.add(
        sys.stdout, 
        level="INFO", 
        format=log_format,
        enqueue=True,
        backtrace=True,
        diagnose=True
    )

    # Add stderr logging with UTC timezone
    logger.add(
        sys.stderr, 
        level="ERROR", 
        format=log_format,
        enqueue=True,
        backtrace=True,
        diagnose=True
    )