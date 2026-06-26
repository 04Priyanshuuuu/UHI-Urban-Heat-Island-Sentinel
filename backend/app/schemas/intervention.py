from pydantic import BaseModel, Field


class InterventionRequest(BaseModel):
    ndvi: float = Field(..., ge=-1.0, le=1.0)
    ndbi: float = Field(..., ge=-1.0, le=1.0)
    ndwi: float = Field(..., ge=-1.0, le=1.0)

    tree_increase: float = Field(default=0.0, ge=0.0)
    cool_roof_increase: float = Field(default=0.0, ge=0.0)
    waterbody_increase: float = Field(default=0.0, ge=0.0)