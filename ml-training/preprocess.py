from pathlib import Path

import pandas as pd


BASE_DIR = Path(__file__).resolve().parent

RAW_DATA = BASE_DIR / "data" / "ahmedabad_training_data.csv"

PROCESSED_DATA = BASE_DIR / "data" / "processed_data.csv"


FEATURES = [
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


def preprocess():

    df = pd.read_csv(RAW_DATA)

    df = df[FEATURES]

    df = df.dropna()

    df = df.drop_duplicates()

    df = df.reset_index(drop=True)

    df.to_csv(PROCESSED_DATA, index=False)

    print(df.head())

    print(f"\nProcessed dataset saved to:\n{PROCESSED_DATA}")


if __name__ == "__main__":
    preprocess()