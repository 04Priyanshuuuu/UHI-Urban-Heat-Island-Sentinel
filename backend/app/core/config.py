from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent

PROJECT_NAME = "UHI Sentinel API"

PROJECT_VERSION = "1.0.0"

API_PREFIX = "/api/v1"

MODEL_PATH = BASE_DIR / "models" / "xgboost_model.pkl"

DATA_DIR = BASE_DIR / "data"

RAW_DATA_DIR = DATA_DIR / "raw"

PROCESSED_DATA_DIR = DATA_DIR / "processed"

GEOJSON_DIR = DATA_DIR / "geojson"

CITY_GEOJSON = GEOJSON_DIR / "city.geojson"

HOST = "0.0.0.0"

PORT = 8000

DEBUG = True