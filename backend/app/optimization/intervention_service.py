from app.ml.model_service import predict_temperature


def simulate_intervention(request):
    before = predict_temperature(
        ndvi=request.ndvi,
        ndbi=request.ndbi,
        ndwi=request.ndwi,
    )

    new_ndvi = min(1.0, request.ndvi + request.tree_increase)

    new_ndbi = max(0.0, request.ndbi - request.cool_roof_increase)

    new_ndwi = min(1.0, request.ndwi + request.waterbody_increase)

    after = predict_temperature(
        ndvi=new_ndvi,
        ndbi=new_ndbi,
        ndwi=new_ndwi,
    )

    reduction = round(before - after, 2)

    return {
        "before_temperature": before,
        "after_temperature": after,
        "temperature_reduction": reduction,
        "updated_features": {
            "ndvi": round(new_ndvi, 3),
            "ndbi": round(new_ndbi, 3),
            "ndwi": round(new_ndwi, 3),
        },
    }