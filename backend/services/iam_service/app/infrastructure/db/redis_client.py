import redis
from urllib.parse import urlparse

from app.config import get_settings

settings = get_settings()

class RedisClient:
    def __init__(self):
        redis_url = settings.REDIS_URL
        try:
            # Parse the Redis URL
            url = urlparse(redis_url)
            host = url.hostname or 'localhost'
            port = url.port or 6379
            
            # Create Redis client with explicit host and port
            self.client = redis.Redis(
                host=host,
                port=port,
                decode_responses=True
            )
            
        except Exception as e:
            print(f"Redis connection error: {str(e)}")
            raise
    
    def get(self, key):
        return self.client.get(key)

    def create(self, key, value, ex=None):
        return self.client.set(key, value, ex=ex)

    def delete(self, key):
        return self.client.delete(key)