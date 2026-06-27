from app.ml.model_service import predict_temperature


def simulate_intervention(request):
    before = predict_temperature(
        ndvi=request.ndvi,
        ndbi=request.ndbi,
        ndwi=request.ndwi,
        albedo=request.albedo,
        air_temp=request.air_temp,
        humidity=request.humidity,
        wind_speed=request.wind_speed,
        elevation=request.elevation,
        slope=request.slope,
    )

    new_ndvi = min(1.0, request.ndvi + request.tree_increase)
    new_ndbi = max(-1.0, request.ndbi - request.cool_roof_increase)
    new_ndwi = min(1.0, request.ndwi + request.waterbody_increase)

    after = predict_temperature(
        ndvi=new_ndvi,
        ndbi=new_ndbi,
        ndwi=new_ndwi,
        albedo=request.albedo,
        air_temp=request.air_temp,
        humidity=request.humidity,
        wind_speed=request.wind_speed,
        elevation=request.elevation,
        slope=request.slope,
    )

    return {
        "before_temperature": before,
        "after_temperature": after,
        "temperature_reduction": round(before - after, 2),
        "updated_features": {
            "ndvi": round(new_ndvi, 3),
            "ndbi": round(new_ndbi, 3),
            "ndwi": round(new_ndwi, 3),
        },
    }