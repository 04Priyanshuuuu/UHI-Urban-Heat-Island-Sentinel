import ee

from config import (
    NUM_SAMPLES,
    RANDOM_SEED,
    EXPORT_SCALE,
    TABLE_EXPORT_DESCRIPTION,
)


def sample_training_data(image, region):
    return image.sample(
        region=region,
        scale=EXPORT_SCALE,
        numPixels=NUM_SAMPLES,
        seed=RANDOM_SEED,
        geometries=True,
    )


def export_training_csv(feature_collection):
    task = ee.batch.Export.table.toDrive(
        collection=feature_collection,
        description=TABLE_EXPORT_DESCRIPTION,
        folder="UHI_Sentinel",
        fileNamePrefix="ahmedabad_training_data",
        fileFormat="CSV",
    )

    task.start()

    return task