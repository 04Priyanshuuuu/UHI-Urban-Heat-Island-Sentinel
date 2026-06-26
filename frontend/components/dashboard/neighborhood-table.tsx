"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

export function NeighborhoodTable() {

  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);

useEffect(() => {
  fetch("http://127.0.0.1:8000/api/v1/dashboard")
    .then((res) => res.json())
    .then((data) => setNeighborhoods(data.neighborhoods));
}, []);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Neighborhood Prioritization</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-cyan-300/5">
              <TableHead>Neighborhood</TableHead>
              <TableHead>Heat Risk Index</TableHead>
              <TableHead className="text-right">Population Exposed</TableHead>
              <TableHead className="text-right">Priority Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {neighborhoods.map((item) => (
              <TableRow key={item.name}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="min-w-44">
                  <div className="flex items-center gap-3">
                    <span className="w-7 font-mono text-xs text-cyan-50/85">
                      {item.heat.toFixed(1)}
                    </span>
                    <div className="h-2.5 flex-1 rounded-full bg-slate-800/80">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.heat * 10}%`,
                          background: riskGradient(item.heat)
                        }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">
                  {item.population.toLocaleString("en-IN")}
                </TableCell>
                <TableCell className="text-right font-mono">{item.priority}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function riskGradient(value: number) {
  if (value >= 8.5) {
    return "linear-gradient(90deg, #ef4444, #e11d48)";
  }

  if (value >= 7) {
    return "linear-gradient(90deg, #f97316, #ef4444)";
  }

  if (value >= 5.5) {
    return "linear-gradient(90deg, #facc15, #f59e0b)";
  }

  return "linear-gradient(90deg, #84cc16, #22c55e)";
}
