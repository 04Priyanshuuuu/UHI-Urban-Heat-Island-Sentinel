import ee

from config import (
    EXPORT_SCALE,
    EXPORT_CRS,
    IMAGE_EXPORT_DESCRIPTION,
)


def export_image_to_geotiff(image, region):
    task = ee.batch.Export.image.toDrive(
        image=image,
        description=IMAGE_EXPORT_DESCRIPTION,
        folder="UHI_Sentinel",
        fileNamePrefix="ahmedabad_feature_stack",
        region=region,
        scale=EXPORT_SCALE,
        crs=EXPORT_CRS,
        maxPixels=1e13,
        fileFormat="GeoTIFF",
    )

    task.start()

    return task