"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { strategyData } from "@/components/dashboard/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StrategyChart() {
  return (
    <Card className="min-h-[286px]">
      <CardHeader>
        <CardTitle>Cooling Potential by Strategy</CardTitle>
      </CardHeader>
      <CardContent className="h-[232px] pb-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={strategyData} margin={{ left: -12, right: 8, top: 18, bottom: 34 }}>
            <CartesianGrid stroke="rgba(103,232,249,0.1)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "rgba(224,250,255,0.72)", fontSize: 10 }}
              axisLine={{ stroke: "rgba(103,232,249,0.2)" }}
              tickLine={false}
              interval={0}
              angle={-18}
              textAnchor="end"
            />
            <YAxis
              tick={{ fill: "rgba(224,250,255,0.72)", fontSize: 10 }}
              axisLine={{ stroke: "rgba(103,232,249,0.2)" }}
              tickLine={false}
              label={{
                value: "Surface reduction (C)",
                angle: -90,
                position: "insideLeft",
                fill: "rgba(224,250,255,0.48)",
                fontSize: 10
              }}
            />
            <Tooltip
              cursor={{ fill: "rgba(103,232,249,0.07)" }}
              contentStyle={{
                background: "rgba(2,8,23,0.92)",
                border: "1px solid rgba(103,232,249,0.25)",
                borderRadius: 8,
                color: "#e0faff"
              }}
              formatter={(value: number) => [`${value.toFixed(1)} C`, "Cooling"]}
            />
            <Bar dataKey="cooling" radius={[4, 4, 0, 0]}>
              {strategyData.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
