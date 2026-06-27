from pydantic import BaseModel, Field


class Features(BaseModel):
    ndvi: float = Field(..., ge=-1.0, le=1.0)
    ndbi: float = Field(..., ge=-1.0, le=1.0)
    ndwi: float = Field(..., ge=-1.0, le=1.0)

    albedo: float = Field(..., ge=0.0, le=1.0)

    air_temp: float

    humidity: float

    wind_speed: float

    elevation: float

    slope: float