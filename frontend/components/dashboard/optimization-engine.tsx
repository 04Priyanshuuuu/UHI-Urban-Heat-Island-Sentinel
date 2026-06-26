"use client";

import { useEffect, useState } from "react";
import { Cpu, Loader2, MapPin, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type OptimizationResponse,
  type OptimizationStrategy,
  optimizeIntervention
} from "@/services/uhi-api";

type OptimizationState =
  | { status: "loading" }
  | { status: "ready"; data: OptimizationResponse }
  | { status: "error"; message: string };

export function OptimizationEngine() {
  const [state, setState] = useState<OptimizationState>({ status: "loading" });

  useEffect(() => {
    let isMounted = true;

    async function loadOptimization() {
      try {
        const data = await optimizeIntervention();
        if (isMounted) {
          setState({ status: "ready", data });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            status: "error",
            message:
              error instanceof Error
                ? error.message
                : "Optimization backend unavailable."
          });
        }
      }
    }

    loadOptimization();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Optimization Engine</CardTitle>
          <p className="mt-1 text-xs text-cyan-100/55">
            NSGA-II balances maximum cooling against minimum implementation cost.
          </p>
        </div>
        {state.status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
        ) : (
          <Cpu className="h-4 w-4 text-cyan-300" />
        )}
      </CardHeader>
      <CardContent>
        {state.status === "ready" ? (
          <OptimizationResults data={state.data} />
        ) : state.status === "error" ? (
          <div className="rounded-md border border-amber-300/25 bg-amber-300/10 p-3 text-xs leading-relaxed text-amber-100">
            Start FastAPI with `model.pkl` to compute NSGA-II intervention optimization.
          </div>
        ) : (
          <div className="grid min-h-48 place-items-center text-xs text-cyan-100/60">
            Solving Pareto frontier...
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function OptimizationResults({ data }: { data: OptimizationResponse }) {
  const strategy = data.top_intervention_strategy;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1fr)]">
      <div className="rounded-lg border border-cyan-300/15 bg-cyan-300/5 p-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/55">
          <Target className="h-3.5 w-3.5 text-emerald-300" />
          Top Intervention Strategy
        </div>
        <p className="mt-2 text-lg font-semibold text-cyan-50">
          {data.recommended_intervention.name}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="Expected Reduction" value={`${data.expected_reduction.toFixed(1)} C`} />
          <Metric
            label="Implementation Cost"
            value={`INR ${(strategy.implementation_cost / 10000000).toFixed(2)} Cr`}
          />
          <Metric label="Predicted LST" value={`${strategy.predicted_lst.toFixed(1)} C`} />
          <Metric label="Priority Score" value={strategy.priority_score.toFixed(1)} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StrategyMix strategy={strategy} />
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/45 p-4">
          <p className="text-xs font-semibold text-cyan-50">Priority Locations</p>
          <div className="mt-3 space-y-2">
            {data.priority_locations.map((location, index) => (
              <div
                key={location}
                className="flex items-center justify-between rounded-md border border-cyan-300/10 bg-cyan-300/5 px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-cyan-50/85">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  {location}
                </span>
                <span className="font-mono text-[10px] text-cyan-100/50">
                  P{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StrategyMix({ strategy }: { strategy: OptimizationStrategy }) {
  const rows = [
    { label: "Tree Cover", value: strategy.tree_cover_percent, color: "bg-emerald-400" },
    { label: "Cool Roof", value: strategy.cool_roof_percent, color: "bg-cyan-300" },
    { label: "Water Body", value: strategy.water_body_percent, color: "bg-blue-400" },
    { label: "Green Roof", value: strategy.green_roof_percent, color: "bg-lime-300" }
  ];

  return (
    <div className="rounded-lg border border-cyan-300/15 bg-slate-950/45 p-4">
      <p className="text-xs font-semibold text-cyan-50">Optimized Mix</p>
      <div className="mt-3 space-y-3">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-cyan-100/70">{row.label}</span>
              <span className="font-mono text-cyan-50">{row.value.toFixed(1)}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.14em] text-cyan-100/45">{label}</p>
      <p className="mt-1 font-mono text-sm font-semibold text-cyan-50">{value}</p>
    </div>
  );
}
