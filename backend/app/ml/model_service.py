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
) -> float:

    features = pd.DataFrame(
        [
            {
                "NDVI": ndvi,
                "NDBI": ndbi,
                "NDWI": ndwi,
            }
        ]
    )

    prediction = model.predict(features)[0]

    return round(float(prediction), 2)