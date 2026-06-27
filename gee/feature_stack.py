import ee

from landsat_processor import create_median_composite


def build_feature_stack(region):
    image = create_median_composite(region)

    stack = image.select([
    "NDVI",
    "NDBI",
    "NDWI",
    "ALBEDO",
    "AIR_TEMP",
    "HUMIDITY",
    "WIND_SPEED",
    "ELEVATION",
    "SLOPE",
    "LST"
]).toFloat()

    return ee.Image(stack)