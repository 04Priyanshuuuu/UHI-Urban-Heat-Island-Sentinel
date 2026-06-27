import io

import matplotlib.pyplot as plt
import numpy as np
import rasterio


def create_png(raster_path):

    with rasterio.open(raster_path) as src:

        lst = src.read(10)

    lst = np.nan_to_num(lst)

    fig = plt.figure(figsize=(8, 8))

    plt.imshow(
        lst,
        cmap="turbo",
    )

    plt.axis("off")

    buffer = io.BytesIO()

    plt.savefig(
        buffer,
        format="png",
        bbox_inches="tight",
        pad_inches=0,
    )

    plt.close()

    buffer.seek(0)

    return buffer