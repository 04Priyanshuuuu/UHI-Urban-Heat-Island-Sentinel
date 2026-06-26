from pydantic import BaseModel, Field


class Features(BaseModel):
    ndvi: float = Field(..., ge=-1.0, le=1.0)
    ndbi: float = Field(..., ge=-1.0, le=1.0)
    ndwi: float = Field(..., ge=-1.0, le=1.0)