# UHI Sentinel Backend

FastAPI backend for the UHI Sentinel project.

## Features

- XGBoost temperature prediction
- Intervention simulation
- REST API
- Health check
- Ready for Next.js integration

## Project Structure

```
backend/
│
├── app/
│   ├── api/
│   ├── core/
│   ├── ml/
│   ├── optimization/
│   ├── schemas/
│   └── main.py
│
├── data/
├── models/
└── requirements.txt
```

## Installation

```bash
pip install -r requirements.txt
```

## Run

```bash
uvicorn app.main:app --reload
```

Server

```
http://127.0.0.1:8000
```

Swagger

```
http://127.0.0.1:8000/docs
```

Health Check

```
GET /health
```

Prediction

```
POST /api/v1/predict
```

Example Request

```json
{
    "ndvi": 0.42,
    "ndbi": 0.18,
    "ndwi": 0.06
}
```

Example Response

```json
{
    "predicted_temperature": 39.74
}
```

Simulation

```
POST /api/v1/simulate
```

Example Request

```json
{
    "ndvi": 0.42,
    "ndbi": 0.18,
    "ndwi": 0.06,
    "tree_increase": 0.15,
    "cool_roof_increase": 0.05,
    "waterbody_increase": 0.04
}
```