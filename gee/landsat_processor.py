import ee

from config import (
    LANDSAT_COLLECTION,
    START_DATE,
    END_DATE,
    ERA5_COLLECTION,
    SRTM_DATASET,
)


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

    albedo = (
        image.select("SR_B2").multiply(0.356)
        .add(image.select("SR_B4").multiply(0.130))
        .add(image.select("SR_B5").multiply(0.373))
        .add(image.select("SR_B6").multiply(0.085))
        .add(image.select("SR_B7").multiply(0.072))
        .subtract(0.0018)
        .rename("ALBEDO")
    )

    lst = (
        image.select("ST_B10")
        .subtract(273.15)
        .rename("LST")
    )

    return image.addBands([
        ndvi,
        ndbi,
        ndwi,
        albedo,
        lst,
    ])


def add_era5_features(image, region):

    era5 = (
        ee.ImageCollection(ERA5_COLLECTION)
        .filterBounds(region)
        .filterDate(START_DATE, END_DATE)
        .select([
            "temperature_2m",
            "dewpoint_temperature_2m",
            "u_component_of_wind_10m",
            "v_component_of_wind_10m",
        ])
        .mean()
    )

    air_temp = (
        era5.select("temperature_2m")
        .subtract(273.15)
        .rename("AIR_TEMP")
    )

    humidity = (
        era5.select("dewpoint_temperature_2m")
        .subtract(273.15)
        .rename("HUMIDITY")
    )

    wind_speed = (
        era5.select("u_component_of_wind_10m")
        .hypot(
            era5.select("v_component_of_wind_10m")
        )
        .rename("WIND_SPEED")
    )

    return image.addBands([
        air_temp,
        humidity,
        wind_speed,
    ])


def add_topography(image):

    dem = ee.Image(SRTM_DATASET)

    elevation = dem.rename("ELEVATION")

    slope = ee.Terrain.slope(dem).rename("SLOPE")

    return image.addBands([
        elevation,
        slope,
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

    image = add_era5_features(image, region)

    image = add_topography(image)

    return image