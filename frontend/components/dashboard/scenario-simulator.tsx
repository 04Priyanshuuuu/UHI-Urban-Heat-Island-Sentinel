"use client";

import { useMemo, useState } from "react";
import { Loader2, Play, ThermometerSun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type InterventionScenario,
  type ScenarioResult,
  simulateIntervention
} from "@/services/uhi-api";

type ScenarioControls = {
  treeCover: number;
  coolRoof: number;
  waterBody: number;
  greenRoof: number;
};

type SimulationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; currentTemperature: number; result: ScenarioResult }
  | { status: "error"; message: string };

const initialControls: ScenarioControls = {
  treeCover: 24,
  coolRoof: 35,
  waterBody: 8,
  greenRoof: 18
};

export function ScenarioSimulator() {
  const [controls, setControls] = useState<ScenarioControls>(initialControls);
  const [simulation, setSimulation] = useState<SimulationState>({ status: "idle" });

  const intervention = useMemo(() => buildScenario(controls), [controls]);
  const reduction =
    simulation.status === "ready" ? Math.max(0, simulation.result.lst_reduction) : 0;

  async function runSimulation() {
    setSimulation({ status: "loading" });

    try {
      const response = await simulateIntervention(intervention);
      setSimulation({
        status: "ready",
        currentTemperature: response.baseline_lst,
        result: response.scenarios[0]
      });
    } catch (error) {
      setSimulation({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Simulation backend is unavailable."
      });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Scenario Simulator</CardTitle>
          <p className="mt-1 text-xs text-cyan-100/55">
            Adjust interventions and run model-backed thermal impact simulation.
          </p>
        </div>
        <button
          type="button"
          onClick={runSimulation}
          disabled={simulation.status === "loading"}
          className="inline-flex items-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/12 px-3 py-2 text-xs font-semibold text-cyan-50 transition hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {simulation.status === "loading" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Play className="h-3.5 w-3.5" />
          )}
          Run Simulation
        </button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1fr)_minmax(280px,0.7fr)]">
          <div className="space-y-4">
            <ScenarioSlider
              label="Tree Cover"
              value={controls.treeCover}
              onChange={(value) => setControls((current) => ({ ...current, treeCover: value }))}
            />
            <ScenarioSlider
              label="Cool Roof"
              value={controls.coolRoof}
              onChange={(value) => setControls((current) => ({ ...current, coolRoof: value }))}
            />
            <ScenarioSlider
              label="Water Body"
              value={controls.waterBody}
              onChange={(value) => setControls((current) => ({ ...current, waterBody: value }))}
            />
            <ScenarioSlider
              label="Green Roof"
              value={controls.greenRoof}
              onChange={(value) => setControls((current) => ({ ...current, greenRoof: value }))}
            />
          </div>

          <ImpactMap controls={controls} reduction={reduction} />

          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            <TemperatureMetric
              label="Current Temperature"
              value={simulation.status === "ready" ? simulation.currentTemperature : null}
            />
            <TemperatureMetric
              label="Predicted Temperature"
              value={simulation.status === "ready" ? simulation.result.predicted_lst : null}
            />
            <TemperatureMetric
              label="Temperature Reduction"
              value={simulation.status === "ready" ? simulation.result.lst_reduction : null}
              accent
            />
            {simulation.status === "error" ? (
              <div className="rounded-md border border-amber-300/25 bg-amber-300/10 p-3 text-xs leading-relaxed text-amber-100 sm:col-span-3 xl:col-span-1">
                Backend simulation unavailable. Start FastAPI with `model.pkl`, then run again.
              </div>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ScenarioSlider({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block rounded-md border border-cyan-300/15 bg-cyan-300/5 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-cyan-50">{label} %</span>
        <span className="font-mono text-sm font-semibold text-cyan-300">{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-300"
      />
    </label>
  );
}

function TemperatureMetric({
  label,
  value,
  accent = false
}: {
  label: string;
  value: number | null;
  accent?: boolean;
}) {
  return (
    <div className="rounded-md border border-cyan-300/15 bg-slate-950/45 p-3">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/55">
        <ThermometerSun className={accent ? "h-3.5 w-3.5 text-emerald-300" : "h-3.5 w-3.5 text-cyan-300"} />
        {label}
      </div>
      <p className={accent ? "mt-2 font-mono text-2xl font-bold text-emerald-300" : "mt-2 font-mono text-2xl font-bold text-cyan-50"}>
        {value === null ? "--" : `${value.toFixed(1)} C`}
      </p>
    </div>
  );
}

function ImpactMap({
  controls,
  reduction
}: {
  controls: ScenarioControls;
  reduction: number;
}) {
  const cells = Array.from({ length: 48 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;
    const centerCooling =
      controls.coolRoof * 0.018 +
      controls.greenRoof * 0.015 -
      Math.abs(col - 3.5) * 0.12;
    const corridorCooling =
      controls.treeCover * 0.012 +
      controls.waterBody * 0.02 -
      Math.abs(row - 2.5) * 0.1;
    const score = Math.max(0, centerCooling + corridorCooling + reduction * 0.3);

    return {
      id: index,
      score,
      opacity: Math.min(0.95, 0.22 + score / 3.8)
    };
  });

  return (
    <div className="relative min-h-64 overflow-hidden rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4">
      <div className="absolute inset-0 grid-overlay opacity-25" />
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-cyan-50">Impact Map</p>
          <p className="mt-1 text-[11px] text-cyan-100/55">
            Cooling intensity by intervention coverage
          </p>
        </div>
        <div className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2 py-1 text-[10px] font-semibold text-emerald-100">
          {reduction > 0 ? `${reduction.toFixed(1)} C reduction` : "Awaiting run"}
        </div>
      </div>
      <div className="relative mt-4 grid grid-cols-8 gap-1.5">
        {cells.map((cell) => (
          <div
            key={cell.id}
            className="aspect-square rounded-sm border border-cyan-50/10"
            style={{
              background:
                cell.score > 2.2
                  ? `rgba(16, 185, 129, ${cell.opacity})`
                  : cell.score > 1.4
                    ? `rgba(34, 211, 238, ${cell.opacity})`
                    : cell.score > 0.7
                      ? `rgba(250, 204, 21, ${cell.opacity})`
                      : "rgba(239, 68, 68, 0.42)"
            }}
          />
        ))}
      </div>
      <div className="relative mt-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100/45">
        <span>Heat Retained</span>
        <span>High Cooling</span>
      </div>
    </div>
  );
}

function buildScenario(controls: ScenarioControls): InterventionScenario {
  return {
    name: "Custom Scenario Simulator",
    ndvi_delta: roundDelta((controls.treeCover + controls.greenRoof * 0.65) / 360),
    ndbi_delta: roundDelta(-(controls.treeCover + controls.greenRoof + controls.waterBody) / 900),
    ndwi_delta: roundDelta(controls.waterBody / 260),
    albedo_delta: roundDelta((controls.coolRoof + controls.greenRoof * 0.35) / 310),
    humidity_delta: roundDelta((controls.treeCover + controls.waterBody) / 18),
    wind_speed_delta: roundDelta(controls.waterBody / 160),
    building_density_delta: roundDelta(-(controls.treeCover + controls.waterBody) / 1100)
  };
}

function roundDelta(value: number) {
  return Number(value.toFixed(4));
}
