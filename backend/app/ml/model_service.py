from pathlib import Path

import joblib
import pandas as pd

from app.core.config import MODEL_PATH


if not Path(MODEL_PATH).exists():
    raise FileNotFoundError(
        f"Model not found: {MODEL_PATH}"
    )


model = joblib.load(MODEL_PATH)


def predict_temperature(
    ndvi: float,
    ndbi: float,
    ndwi: float,
    albedo: float,
    air_temp: float,
    humidity: float,
    wind_speed: float,
    elevation: float,
    slope: float,
) -> float:

    features = pd.DataFrame(
        [
            {
                "NDVI": ndvi,
                "NDBI": ndbi,
                "NDWI": ndwi,
                "ALBEDO": albedo,
                "AIR_TEMP": air_temp,
                "HUMIDITY": humidity,
                "WIND_SPEED": wind_speed,
                "ELEVATION": elevation,
                "SLOPE": slope,
            }
        ]
    )

    prediction = model.predict(features)[0]

    return round(float(prediction), 2)