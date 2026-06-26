from app.services.heatmap_service import load_heatmap

materials = [
    {
        "material": "Conventional Asphalt",
        "albedo": 0.08,
        "surfaceTemp": 62.3,
        "cooling": "-",
        "cost": 450,
        "durability": "7-10",
    },
    {
        "material": "Cool Pavement (Light)",
        "albedo": 0.45,
        "surfaceTemp": 44.7,
        "cooling": 9.8,
        "cost": 650,
        "durability": "10-15",
    },
    {
        "material": "Cool Pavement (Dark)",
        "albedo": 0.28,
        "surfaceTemp": 50.2,
        "cooling": 6.1,
        "cost": 600,
        "durability": "10-15",
    },
    {
        "material": "White Reflective Roof",
        "albedo": 0.78,
        "surfaceTemp": 38.6,
        "cooling": 12.4,
        "cost": 500,
        "durability": "10-20",
    },
    {
        "material": "Green Roof",
        "albedo": 0.65,
        "surfaceTemp": 35.1,
        "cooling": 7.1,
        "cost": 1200,
        "durability": "15-25",
    },
    
]


def get_dashboard():
    heatmap = load_heatmap()

    neighborhoods = []

    for feature in heatmap["geojson"]["features"]:
        p = feature["properties"]

        neighborhoods.append(
            {
                "name": p["neighborhood"],
                "heat": p["heatIndex"],
                "population": 15000 + p["priorityScore"] * 180,
                "priority": p["priorityScore"],
            }
        )

    return {
        "materials": materials,
        "neighborhoods": neighborhoods,
    }