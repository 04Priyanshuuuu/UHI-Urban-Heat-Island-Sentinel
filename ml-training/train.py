from pathlib import Path
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
)

from xgboost import XGBRegressor


BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = BASE_DIR / "data" / "ahmedabad_training_data.csv"

MODEL_DIR = BASE_DIR / "models"
MODEL_DIR.mkdir(parents=True, exist_ok=True)

MODEL_PATH = MODEL_DIR / "xgboost_model.pkl"


def load_data():
    df = pd.read_csv(DATA_PATH)

    df = df.dropna()
    df = df.drop_duplicates()
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)

    return df[
        [
            "NDVI",
            "NDBI",
            "NDWI",
            "ALBEDO",
            "AIR_TEMP",
            "HUMIDITY",
            "WIND_SPEED",
            "ELEVATION",
            "SLOPE",
            "LST",
        ]
    ]


def prepare_data(df):

    X = df[
        [
            "NDVI",
            "NDBI",
            "NDWI",
            "ALBEDO",
            "AIR_TEMP",
            "HUMIDITY",
            "WIND_SPEED",
            "ELEVATION",
            "SLOPE",
        ]
    ]

    y = df["LST"]

    return train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        shuffle=True,
    )



def build_model():
    return XGBRegressor(
        n_estimators=500,
        learning_rate=0.03,
        max_depth=5,
        min_child_weight=3,
        subsample=0.8,
        colsample_bytree=0.8,
        gamma=0.1,
        reg_alpha=0.1,
        reg_lambda=1.0,
        objective="reg:squarederror",
        random_state=42,
    )


def evaluate(model, X_test, y_test):
    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    mse = mean_squared_error(y_test, predictions)
    rmse = mse ** 0.5
    r2 = r2_score(y_test, predictions)

    print("\nModel Performance")
    print("-" * 30)
    print(f"MAE  : {mae:.3f}")
    print(f"RMSE : {rmse:.3f}")
    print(f"R²   : {r2:.3f}")


def save_model(model):
    joblib.dump(model, MODEL_PATH)

    print(f"\nModel saved to:\n{MODEL_PATH}")


def main():
    print("Loading dataset...")

    df = load_data()

    print(f"Samples: {len(df)}")

    X_train, X_test, y_train, y_test = prepare_data(df)

    print("Training model...")

    model = build_model()

    model.fit(X_train, y_train)

    evaluate(model, X_test, y_test)

    save_model(model)


if __name__ == "__main__":
    main()
