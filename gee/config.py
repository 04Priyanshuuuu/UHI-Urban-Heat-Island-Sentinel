"""
Project configuration.

All common settings are kept here so they can be changed
without editing the rest of the project.
"""

from pathlib import Path

# --------------------------------------------------
# Dates
# --------------------------------------------------

START_DATE = "2025-03-01"
END_DATE = "2025-06-30"

# --------------------------------------------------
# Landsat Collection
# --------------------------------------------------

LANDSAT_COLLECTION = "LANDSAT/LC08/C02/T1_L2"
ERA5_COLLECTION = "ECMWF/ERA5_LAND/HOURLY"

SRTM_DATASET = "USGS/SRTMGL1_003"

# --------------------------------------------------
# Export Settings
# --------------------------------------------------

EXPORT_SCALE = 30          # Landsat resolution (meters)
EXPORT_CRS = "EPSG:4326"

# --------------------------------------------------
# Training Sample Settings
# --------------------------------------------------

NUM_SAMPLES = 10000
RANDOM_SEED = 42

# --------------------------------------------------
# Output Folder
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent

OUTPUT_DIR = BASE_DIR / "output"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# GeoTIFF

STACK_FILENAME = OUTPUT_DIR / "ahmedabad_feature_stack.tif"

# CSV

CSV_EXPORT_NAME = "Ahmedabad_Training_Data"

# Earth Engine Export Names

IMAGE_EXPORT_DESCRIPTION = "Ahmedabad_Feature_Stack"

TABLE_EXPORT_DESCRIPTION = "Ahmedabad_Training_Data"