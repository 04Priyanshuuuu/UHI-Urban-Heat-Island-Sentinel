
from pathlib import Path

import joblib
import pandas as pd
import shap


BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "xgboost_model.pkl"

DATA_PATH = BASE_DIR / "data" / "processed_data.csv"


def load_model():
    return joblib.load(MODEL_PATH)


def load_data():
    df = pd.read_csv(DATA_PATH)

    return df[["NDVI", "NDBI", "NDWI"]]





def generate_shap_values():
    model = load_model()

    X = load_data()

    explainer = shap.TreeExplainer(model)

    shap_values = explainer.shap_values(X)

    importance = (
        pd.DataFrame(
            {
                "feature": X.columns,
                "importance": abs(shap_values).mean(axis=0),
            }
        )
        .sort_values("importance", ascending=False)
    )

    results = []

    for feature in importance.to_dict("records"):
        results.append(
            {
                "feature": feature["feature"],
                "impact": round(float(feature["importance"]), 3),
                "shap_value": round(float(feature["importance"]), 3),
                "direction": "warming"
                if feature["feature"] == "NDBI"
                else "cooling",
            }
        )

    return results


if __name__ == "__main__":
    print(generate_shap_values())