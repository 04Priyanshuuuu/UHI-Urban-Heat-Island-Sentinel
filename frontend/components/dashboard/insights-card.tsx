"use client";

import { useEffect, useMemo, useState } from "react";
import { BrainCircuit, CheckCircle2, Cpu, Loader2, RadioTower } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type FeatureImpact,
  type OptimizationResponse,
  type PredictionResponse,
  optimizeIntervention,
  predictTemperature
} from "@/services/uhi-api";

type ApiState =
  | { status: "loading" }
  | {
      status: "ready";
      prediction: PredictionResponse;
      optimization: OptimizationResponse;
    }
  | { status: "error"; message: string };

export function InsightsCard() {
  const [apiState, setApiState] = useState<ApiState>({ status: "loading" });

  useEffect(() => {
    let isMounted = true;

    async function loadInsights() {
      try {
        const [prediction, optimization] = await Promise.all([
          predictTemperature(),
          optimizeIntervention()
        ]);

        if (isMounted) {
          setApiState({ status: "ready", prediction, optimization });
        }
      } catch (error) {
        if (isMounted) {
          setApiState({
            status: "error",
            message: error instanceof Error ? error.message : "Backend unavailable"
          });
        }
      }
    }

    loadInsights();

    return () => {
      isMounted = false;
    };
  }, []);

  const recommendations = useMemo(() => {
    if (apiState.status !== "ready") {
      return [
        "Connect FastAPI and model.pkl to generate live intervention recommendations.",
        "Expected API: POST /predict-temperature and POST /optimize-intervention."
      ];
    }

    return generateRecommendations(
      apiState.prediction.top_heat_drivers,
      apiState.optimization.recommended_intervention.name
    );
  }, [apiState]);

  return (
    <Card className="min-h-[286px]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>AIML Insights</CardTitle>
        {apiState.status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
        ) : apiState.status === "ready" ? (
          <RadioTower className="h-4 w-4 text-emerald-300" />
        ) : (
          <Cpu className="h-4 w-4 text-amber-300" />
        )}
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-[132px_minmax(0,1fr)] xl:grid-cols-[138px_minmax(0,1fr)]">
          <div className="relative grid min-h-36 place-items-center">
            <div className="absolute h-32 w-32 rounded-full border border-cyan-300/25 bg-cyan-300/10 shadow-glow" />
            <div className="absolute h-24 w-24 rounded-full border border-cyan-300/25" />
            <BrainCircuit className="relative h-20 w-20 text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,0.85)]" />
          </div>
          <div>
            <p className="text-xs leading-relaxed text-cyan-100/70">
              {apiState.status === "ready"
                ? `Predicted LST: ${apiState.prediction.predicted_lst.toFixed(1)} C. SHAP model attribution is ranking active heat drivers from the FastAPI backend.`
                : apiState.status === "loading"
                  ? "Loading live model explanation from FastAPI..."
                  : "FastAPI insights are not connected yet. Start the backend with model.pkl to enable live SHAP analysis."}
            </p>
            <DriverImpacts impacts={apiState.status === "ready" ? apiState.prediction.shap_values : []} />
            <ul className="mt-4 space-y-2">
              {recommendations.map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-snug text-cyan-50/85">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DriverImpacts({ impacts }: { impacts: FeatureImpact[] }) {
  const rows = [
    { label: "Vegetation Impact", feature: "NDVI" },
    { label: "Built-up Impact", feature: "NDBI" },
    { label: "Humidity Impact", feature: "Humidity" },
    { label: "Albedo Impact", feature: "Albedo" }
  ].map((row) => ({
    ...row,
    impact: impacts.find((item) => item.feature === row.feature)
  }));

  return (
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {rows.map((row) => {
        const width = row.impact ? Math.min(100, Math.max(8, row.impact.impact * 18)) : 8;
        const isWarming = row.impact?.direction === "warming";

        return (
          <div
            key={row.feature}
            className="rounded-md border border-cyan-300/15 bg-cyan-300/5 p-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100/60">
                {row.label}
              </span>
              <span className={isWarming ? "text-xs text-orange-300" : "text-xs text-cyan-300"}>
                {row.impact ? row.impact.shap_value.toFixed(2) : "--"}
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-slate-800">
              <div
                className={
                  isWarming
                    ? "h-full rounded-full bg-gradient-to-r from-yellow-300 to-red-500"
                    : "h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300"
                }
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function generateRecommendations(
  topDrivers: FeatureImpact[],
  recommendedIntervention: string
) {
  const recommendations = [
    `Recommended intervention: ${recommendedIntervention}.`
  ];

  for (const driver of topDrivers.slice(0, 3)) {
    if (driver.feature === "NDVI") {
      recommendations.push(
        driver.direction === "warming"
          ? "Vegetation deficit is increasing LST; prioritize shade corridors and urban greening."
          : "Vegetation is reducing LST; protect high-NDVI zones from built-up expansion."
      );
    }

    if (driver.feature === "NDBI" || driver.feature === "Building Density") {
      recommendations.push(
        "Built-up intensity is a major heat driver; target dense blocks for cool roofs and permeable pavement."
      );
    }

    if (driver.feature === "Humidity" || driver.feature === "NDWI") {
      recommendations.push(
        "Moisture conditions are influencing thermal stress; add blue-green corridors where feasible."
      );
    }

    if (driver.feature === "Albedo") {
      recommendations.push(
        "Albedo has strong model impact; increase reflective roof and pavement coverage in priority zones."
      );
    }
  }

  return Array.from(new Set(recommendations)).slice(0, 5);
}
