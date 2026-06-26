import ee

PROJECT_ID = "uhi-sentinel"


def initialize():
    try:
        ee.Initialize(project=PROJECT_ID)
        print("Earth Engine initialized successfully.")
    except Exception:
        print("Authenticating...")
        ee.Authenticate()
        ee.Initialize(project=PROJECT_ID)
        print("Earth Engine initialized successfully.")