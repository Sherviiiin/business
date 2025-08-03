from sqlmodel import SQLModel


class TokenSchema(SQLModel):
    access_token: str
    token_type: str
