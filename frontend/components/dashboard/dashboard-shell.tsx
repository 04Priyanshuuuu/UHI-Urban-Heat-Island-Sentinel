"use client";

import dynamic from "next/dynamic";
import { Activity, Database, Satellite, ShieldCheck } from "lucide-react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { InsightsCard } from "@/components/dashboard/insights-card";
import { StrategyChart } from "@/components/dashboard/strategy-chart";
import { MaterialTable } from "@/components/dashboard/material-table";
import { NeighborhoodTable } from "@/components/dashboard/neighborhood-table";
import { OptimizationEngine } from "@/components/dashboard/optimization-engine";
import { ScenarioSimulator } from "@/components/dashboard/scenario-simulator";
import { Badge } from "@/components/ui/badge";

const HeatMap = dynamic(
  () => import("@/components/dashboard/heat-map").then((mod) => mod.HeatMap),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full min-h-[420px] place-items-center bg-slate-950/80 text-sm text-cyan-100/70">
        Initializing orbital GIS layer...
      </div>
    )
  }
);

export function DashboardShell() {
  return (
    <main className="min-h-screen p-3 text-cyan-50 lg:p-4">
      <div className="pointer-events-none fixed inset-0 grid-overlay opacity-25" />
      <div className="relative mx-auto grid max-w-[1800px] gap-3 lg:grid-cols-[86px_minmax(0,1fr)]">
        <Sidebar />

        <section className="min-w-0 space-y-3">
          <header className="sentinel-panel flex flex-col gap-3 rounded-lg px-4 py-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
                <Satellite className="h-4 w-4" />
                ISRO/NASA Urban Climate Console
              </div>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                UHI Sentinel
              </h1>
            </div>
            <div className="grid grid-cols-2 gap-2 md:flex">
              <SystemPill icon={ShieldCheck} label="Model" value="AIML v4.2" />
              <SystemPill icon={Database} label="Tiles" value="Live GIS" />
              <SystemPill icon={Activity} label="Risk" value="Elevated" alert />
            </div>
          </header>

          <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_430px]">
            <section className="sentinel-panel min-h-[430px] overflow-hidden rounded-lg">
              <div className="sentinel-header flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-cyan-50">
                    Urban Heat Map (Surface Temperature)
                  </h2>
                  <p className="mt-1 text-xs text-cyan-100/55">
                    Ahmedabad metro synthetic thermal grid, street-level overlay
                  </p>
                </div>
                <Badge className="border-emerald-300/30 bg-emerald-300/10 text-emerald-100">
                  <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#86efac]" />
                  Streaming
                </Badge>
              </div>
              <div className="h-[470px] md:h-[560px] xl:h-[610px]">
                <HeatMap />
              </div>
            </section>

            <aside className="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
              <InsightsCard />
              <StrategyChart />
            </aside>
          </div>

          <section className="grid gap-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.8fr)]">
            <MaterialTable />
            <NeighborhoodTable />
          </section>

          <ScenarioSimulator />

          <OptimizationEngine />
        </section>
      </div>
    </main>
  );
}

function SystemPill({
  icon: Icon,
  label,
  value,
  alert = false
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-cyan-300/15 bg-cyan-300/5 px-3 py-2">
      <Icon className={alert ? "h-4 w-4 text-amber-300" : "h-4 w-4 text-cyan-300"} />
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-100/45">
          {label}
        </p>
        <p className="text-xs font-semibold text-cyan-50">{value}</p>
      </div>
    </div>
  );
}
