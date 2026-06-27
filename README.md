# 🌍 UHI Sentinel

AI-powered Urban Heat Island Intelligence Platform built using Google Earth Engine, XGBoost, FastAPI and Next.js.

---

## Overview

UHI Sentinel predicts Land Surface Temperature (LST) using multi-source satellite imagery and environmental variables. The platform combines remote sensing, machine learning, explainable AI, and GIS visualization to identify urban heat hotspots and evaluate cooling interventions.

---

## Features

- Landsat-8 Feature Extraction
- ERA5 Weather Integration
- SRTM Elevation Features
- XGBoost Temperature Prediction
- SHAP Explainability
- Interactive GIS Dashboard
- Raster + GeoJSON Overlay
- Scenario Simulator
- Urban Cooling Optimization

---

## Dataset

Satellite Sources

- Landsat-8
- ERA5-Land
- SRTM DEM

Generated Features

- NDVI
- NDBI
- NDWI
- Albedo
- Air Temperature
- Humidity
- Wind Speed
- Elevation
- Slope
- Land Surface Temperature

---

## Model

Algorithm

XGBoost Regressor

Performance

MAE : 1.39°C

RMSE : 1.79°C

R² : 0.763

---

## Tech Stack

Frontend

- Next.js
- TailwindCSS
- Leaflet

Backend

- FastAPI
- Pydantic

Machine Learning

- XGBoost
- SHAP

Geospatial

- Google Earth Engine
- Landsat-8
- ERA5
- SRTM

---

## Dashboard Modules

- Urban Heat Map
- SHAP Insights
- Intervention Simulator
- Optimization Engine
- Neighborhood Prioritization
- Material Performance Comparison

---
## Screenshots

<img width="1888" height="857" alt="image" src="https://github.com/user-attachments/assets/302e416a-21d5-429e-ad7d-92b32acaff0e" />
<img width="1888" height="852" alt="image" src="https://github.com/user-attachments/assets/ef24917c-6faa-4442-90f8-9de131f1ead6" />
<img width="1887" height="848" alt="image" src="https://github.com/user-attachments/assets/7dc45fad-a22f-43b1-b9e8-bdd815b140e0" />
<img width="1883" height="847" alt="image" src="https://github.com/user-attachments/assets/826e0b0a-e3d2-4af8-a231-2a4f4348f7ed" />


---

## Future Improvements

- Multi-city support
- Real-time weather integration
- Time-series LST forecasting
- Building footprint extraction
- Sentinel-2 integration
- Deployment on cloud infrastructure
