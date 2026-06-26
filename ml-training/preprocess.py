from pathlib import Path

import pandas as pd


BASE_DIR = Path(__file__).resolve().parent

RAW_DATA = BASE_DIR / "data" / "ahmedabad_training_data.csv"

PROCESSED_DATA = BASE_DIR / "data" / "processed_data.csv"


def preprocess():
    df = pd.read_csv(RAW_DATA)

    df = df[["NDVI", "NDBI", "NDWI", "LST"]]

    df = df.dropna()

    df = df.reset_index(drop=True)

    df.to_csv(PROCESSED_DATA, index=False)

    print(f"Processed data saved to:\n{PROCESSED_DATA}")

    return df


if __name__ == "__main__":
    preprocess()