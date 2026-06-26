from pathlib import Path

import joblib
import pandas as pd


BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "xgboost_model.pkl"


model = joblib.load(MODEL_PATH)


def predict_temperature(ndvi, ndbi, ndwi):
    data = pd.DataFrame([
        {
            "NDVI": ndvi,
            "NDBI": ndbi,
            "NDWI": ndwi,
        }
    ])

    prediction = model.predict(data)[0]

    return round(float(prediction), 2)


if __name__ == "__main__":
    ndvi = float(input("NDVI: "))
    ndbi = float(input("NDBI: "))
    ndwi = float(input("NDWI: "))

    temperature = predict_temperature(
        ndvi,
        ndbi,
        ndwi,
    )

    print(f"\nPredicted LST: {temperature} °C")