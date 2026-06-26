import ee


def get_ahmedabad_geometry(buffer_meters=1000):
    region = ee.Geometry.Rectangle([
        72.35,
        22.85,
        72.85,
        23.25
    ])

    return region.buffer(buffer_meters)