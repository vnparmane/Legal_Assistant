from pydantic import BaseModel

class Settings(BaseModel):
    SECRET_KEY = "hiihhi"
    ALGORITHM = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES = 60

settings = Settings()