import json

from app.core.config import CITY_GEOJSON


def load_heatmap():
    with open(CITY_GEOJSON, "r", encoding="utf-8") as file:
        geojson = json.load(file)

    temperatures = [
        feature["properties"]["temperature"]
        for feature in geojson["features"]
    ]

    statistics = {
        "min_temperature": round(min(temperatures), 2),
        "max_temperature": round(max(temperatures), 2),
        "average_temperature": round(
            sum(temperatures) / len(temperatures),
            2,
        ),
    }

    return {
        "geojson": geojson,
        "statistics": statistics,
    }