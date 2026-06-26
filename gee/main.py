from auth import initialize

from study_area import get_ahmedabad_geometry

from feature_stack import build_feature_stack

from export_geotiff import export_image_to_geotiff

from export_training_data import (
    sample_training_data,
    export_training_csv,
)


def main():
    initialize()

    print("Earth Engine initialized")

    region = get_ahmedabad_geometry()

    print("Study area loaded")

    feature_stack = build_feature_stack(region)

    print("Feature stack created")

    image_task = export_image_to_geotiff(
        feature_stack,
        region,
    )

    print(f"GeoTIFF export started: {image_task.status()['state']}")

    samples = sample_training_data(
        feature_stack,
        region,
    )

    csv_task = export_training_csv(samples)

    print(f"CSV export started: {csv_task.status()['state']}")

    print("Check the Tasks tab in Google Earth Engine or your Google Drive.")


if __name__ == "__main__":
    main()