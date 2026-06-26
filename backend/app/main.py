from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import (
    PROJECT_NAME,
    PROJECT_VERSION,
    API_PREFIX,
)

from app.api.routes import router


app = FastAPI(
    title=PROJECT_NAME,
    version=PROJECT_VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    router,
    prefix=API_PREFIX,
)


