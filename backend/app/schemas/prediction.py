from pydantic import BaseModel


class FeatureImpact(BaseModel):
    feature: str
    shap_value: float
    impact: float
    direction: str


class PredictionResponse(BaseModel):
    predicted_temperature: float
    shap_values: list[FeatureImpact]
    top_heat_drivers: list[FeatureImpact]
    model: str
    unit: str