export type UrbanHeatFeatures = {
  ndvi: number;
  ndbi: number;
  ndwi: number;
  albedo: number;
  air_temp: number;
  humidity: number;
  wind_speed: number;
  elevation: number;
  slope: number;
};

export type FeatureImpact = {
  feature: string;
  shap_value: number;
  impact: number;
  direction: "warming" | "cooling";
};

export type PredictionResponse = {
  predicted_lst: number;
  shap_values: FeatureImpact[];
  top_heat_drivers: FeatureImpact[];
  unit: string;
  model: string;
};

export type ScenarioResult = {
  name: string;
  predicted_lst: number;
  lst_reduction: number;
  priority_score: number;
};

export type InterventionScenario = {
  name: string;
  ndvi_delta?: number;
  ndbi_delta?: number;
  ndwi_delta?: number;
  albedo_delta?: number;
  humidity_delta?: number;
  wind_speed_delta?: number;
  building_density_delta?: number;
};

export type SimulationResponse = {
  baseline_lst: number;
  scenarios: ScenarioResult[];
  unit: string;
};

export type OptimizationStrategy = {
  tree_cover_percent: number;
  cool_roof_percent: number;
  water_body_percent: number;
  green_roof_percent: number;
  implementation_cost: number;
  predicted_lst: number;
  expected_reduction: number;
  priority_score: number;
};

export type OptimizationResponse = {
  baseline_lst: number;
  top_intervention_strategy: OptimizationStrategy;
  expected_reduction: number;
  priority_locations: string[];
  pareto_front: OptimizationStrategy[];
  recommended_intervention: ScenarioResult;
  ranked_interventions: ScenarioResult[];
  target_met: boolean;
  unit: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://127.0.0.1:8000/api/v1";

export type FeatureImpact = {
  feature: string;
  shap_value: number;
  impact: number;
  direction: "warming" | "cooling";
};

export type PredictionResponse = {
  predicted_lst: number;
  shap_values: FeatureImpact[];
  top_heat_drivers: FeatureImpact[];
  unit: string;
  model: string;
};


export async function getDashboardData() {
  const response = await fetch(`${API_BASE_URL}/dashboard`);

  if (!response.ok) {
    throw new Error("Dashboard API failed");
  }

  return response.json();
}


export async function simulateIntervention(
  scenario: InterventionScenario
): Promise<SimulationResponse> {
  const response = await fetch(`${API_BASE_URL}/simulate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
        ndvi: 0.45,
        ndbi: 0.12,
        ndwi: 0.08,

        albedo: 0.18,
        air_temp: 31.2,
        humidity: 16.5,
        wind_speed: 1.8,
        elevation: 55,
        slope: 2.3,

        tree_increase: scenario.ndvi_delta ?? 0,
        cool_roof_increase: Math.abs(scenario.ndbi_delta ?? 0),
        waterbody_increase: scenario.ndwi_delta ?? 0,
      }),
  });

  if (!response.ok) {
    throw new Error("Simulation failed");
  }

  const data = await response.json();

  return {
    baseline_lst: data.before_temperature,
    unit: "°C",
    scenarios: [
      {
        name: scenario.name,
        predicted_lst: data.after_temperature,
        lst_reduction: data.temperature_reduction,
        priority_score: 82,
      },
    ],
  };
}

export async function optimizeIntervention(): Promise<OptimizationResponse> {
  const simulation = await simulateIntervention({
    name: "Optimized Strategy",
    ndvi_delta: 0.20,
    ndbi_delta: -0.15,
    ndwi_delta: 0.10,
  });

  const result = simulation.scenarios[0];

  const strategy: OptimizationStrategy = {
    tree_cover_percent: 35,
    cool_roof_percent: 40,
    water_body_percent: 15,
    green_roof_percent: 25,
    implementation_cost: 45000000,
    predicted_lst: result.predicted_lst,
    expected_reduction: result.lst_reduction,
    priority_score: result.priority_score,
  };

  return {
    baseline_lst: simulation.baseline_lst,
    top_intervention_strategy: strategy,
    expected_reduction: result.lst_reduction,
    priority_locations: [
      "Downtown",
      "Northview",
      "Eastwood",
    ],
    pareto_front: [strategy],
    recommended_intervention: result,
    ranked_interventions: [result],
    target_met: result.lst_reduction >= 2,
    unit: "°C",
  };
}

export async function predictTemperature(): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ndvi: 0.45,
      ndbi: 0.12,
      ndwi: 0.08,
    }),
  });

  if (!response.ok) {
    throw new Error("Prediction failed");
  }

  const data = await response.json();

  return {
    predicted_lst: data.predicted_temperature,
    shap_values: data.shap_values,
    top_heat_drivers: data.top_heat_drivers,
    model: data.model,
    unit: data.unit,
  };
}