# 🌍 UHI Sentinel

AI-powered Urban Heat Island (UHI) analysis and cooling intervention platform built for the ISRO Hackathon.

The system identifies urban heat hotspots using satellite-derived indices and predicts land surface temperature using Machine Learning. It also simulates cooling strategies such as tree plantation, cool roofs and water bodies to estimate temperature reduction.

---

## Features

- Urban Heat Map Visualization
- Land Surface Temperature Prediction
- SHAP-based Feature Importance
- Scenario Simulator
- Cooling Strategy Recommendation
- GeoJSON Interactive Map
- FastAPI Backend
- Next.js Dashboard
- XGBoost ML Model

---

## Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Leaflet
- Recharts

### Backend

- FastAPI
- Pydantic
- XGBoost
- SHAP
- Joblib

### Geospatial

- GeoJSON
- OpenStreetMap
- Google Earth Engine (planned)

---

## Machine Learning

Current Features

- NDVI
- NDBI
- NDWI

Target Variable

- Land Surface Temperature (LST)

Model

- XGBoost Regressor

Explainability

- SHAP

---

## Project Structure

```
frontend/
backend/
ml-training/
gee/
data/
models/
```

---

## Current Status

- Heatmap API
- Dashboard API
- Prediction API
- Scenario Simulation
- SHAP Integration
- Interactive Dashboard

---

## Future Improvements

- Physics-Informed Machine Learning
- Multi-city Support
- Google Earth Engine Automation
- NSGA-II Optimization
- Real-time Satellite Integration

---

## Screenshots

(Add dashboard screenshots here)

---

## License

MIT
