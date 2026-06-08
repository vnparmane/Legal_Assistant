from fastapi import FastAPI 
from .routers import user, auth, post


app = FastAPI()
