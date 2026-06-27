from fastapi import APIRouter, HTTPException
from app.services.dashboard_service import get_dashboard
from app.schemas.features import Features
from app.schemas.prediction import PredictionResponse
from app.schemas.intervention import InterventionRequest
from app.services.heatmap_service import load_heatmap
from app.ml.model_service import predict_temperature
from app.optimization.intervention_service import simulate_intervention
from app.ml.shap_service import get_shap_values
import traceback
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import StreamingResponse
from app.services.raster_service import create_png



router = APIRouter()


@router.get("/")
def root():
    return {
        "message": "UHI Sentinel API",
        "status": "running"
    }


@router.get("/health")
def health():
    return {
        "status": "healthy"
    }


@router.post(
    "/predict",
    response_model=PredictionResponse,
)
def predict(features: Features):
    try:
        temperature = predict_temperature(
            ndvi=features.ndvi,
            ndbi=features.ndbi,
            ndwi=features.ndwi,
            albedo=features.albedo,
            air_temp=features.air_temp,
            humidity=features.humidity,
            wind_speed=features.wind_speed,
            elevation=features.elevation,
            slope=features.slope,
        )

        shap_values = get_shap_values()

        return PredictionResponse(
            predicted_temperature=temperature,
            shap_values=shap_values,
            top_heat_drivers=shap_values[:3],
            model="XGBoost",
            unit="°C",
        )

  

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )

@router.post("/simulate")
def simulate(request: InterventionRequest):
    try:
        result = simulate_intervention(request)

        return result

    


    except Exception as e:
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )
    

@router.get("/heatmap")
def heatmap():
    try:
        return load_heatmap()

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )
    
@router.get("/dashboard")
def dashboard():
    return get_dashboard()

@router.get("/raster")
def get_raster():

    raster = (
        Path(__file__)
        .resolve()
        .parents[2]
        / "data"
        / "raster"
        / "ahmedabad_feature_stack.tif"
    )

    if not raster.exists():
        raise HTTPException(
            status_code=404,
            detail="Raster not found"
        )

    return FileResponse(
        raster,
        media_type="image/tiff",
        filename="ahmedabad_feature_stack.tif",
    )


@router.get("/raster-image")
def raster_image():

    raster = (
        Path(__file__)
        .resolve()
        .parents[2]
        / "data"
        / "raster"
        / "ahmedabad_feature_stack.tif"
    )

    png = create_png(raster)

    return StreamingResponse(
        png,
        media_type="image/png",
    )