from fastapi import FastAPI
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware


from app.api.endpoint.users import user_router
from app.infrastructure.db.db_connection import create_db_and_tables

 
app = FastAPI(
    title="IAM Service",
    description="Identity and Access Management Service",
    version="1.0.0"
)

app.include_router(user_router, prefix="/api/users", tags=["users"])

@app.on_event("startup")
def on_startup():
    create_db_and_tables()



# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://karnazar.localhost"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 



@app.get("/")
async def root():
    return {"message": "IAM Service is running"}
