import ee

from config import LANDSAT_COLLECTION
from config import START_DATE
from config import END_DATE


def mask_clouds(image):
    qa = image.select("QA_PIXEL")

    mask = (
        qa.bitwiseAnd(1 << 3).eq(0)
        .And(qa.bitwiseAnd(1 << 4).eq(0))
        .And(qa.bitwiseAnd(1 << 5).eq(0))
    )

    return image.updateMask(mask)


def apply_scale_factors(image):
    optical = (
        image.select("SR_B.*")
        .multiply(0.0000275)
        .add(-0.2)
    )

    thermal = (
        image.select("ST_B10")
        .multiply(0.00341802)
        .add(149.0)
    )

    return (
        image.addBands(optical, overwrite=True)
        .addBands(thermal.rename("ST_B10"), overwrite=True)
    )


def add_indices(image):
    ndvi = image.normalizedDifference(
        ["SR_B5", "SR_B4"]
    ).rename("NDVI")

    ndbi = image.normalizedDifference(
        ["SR_B6", "SR_B5"]
    ).rename("NDBI")

    ndwi = image.normalizedDifference(
        ["SR_B3", "SR_B5"]
    ).rename("NDWI")

    lst = (
        image.select("ST_B10")
        .subtract(273.15)
        .rename("LST")
    )

    return image.addBands([
        ndvi,
        ndbi,
        ndwi,
        lst
    ])


def get_landsat_collection(region):
    collection = (
        ee.ImageCollection(LANDSAT_COLLECTION)
        .filterBounds(region)
        .filterDate(START_DATE, END_DATE)
        .filter(ee.Filter.lt("CLOUD_COVER", 20))
        .map(mask_clouds)
        .map(apply_scale_factors)
        .map(add_indices)
    )

    return collection


def create_median_composite(region):
    image = (
        get_landsat_collection(region)
        .median()
        .clip(region)
    )

    return image