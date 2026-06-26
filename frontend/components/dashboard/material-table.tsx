"use client";
import { useEffect, useState } from "react";
import { getDashboardData } from "@/services/uhi-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

export function MaterialTable() {
  const [materials, setMaterials] = useState<any[]>([]);

  useEffect(() => {
    getDashboardData().then((data) => {
      setMaterials(data.materials);
    });
  }, []);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Material Performance Comparison</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-cyan-300/5">
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Albedo</TableHead>
              <TableHead className="text-right">Surface Temp (C)</TableHead>
              <TableHead className="text-right">Daytime Cooling (C)</TableHead>
              <TableHead className="text-right">Cost (INR/m2)</TableHead>
              <TableHead className="text-right">Durability (yrs)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {materials.map((item) => (
              <TableRow key={item.material}>
                <TableCell className="min-w-48 font-medium">{item.material}</TableCell>
                <TableCell className="text-right font-mono text-emerald-300">
                  {item.albedo.toFixed(2)}
                </TableCell>
                <TableCell className="text-right font-mono">
                  <span className={item.surfaceTemp > 55 ? "text-red-300" : "text-cyan-100"}>
                    {item.surfaceTemp.toFixed(1)}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono text-cyan-300">
                  {typeof item.cooling === "number" ? item.cooling.toFixed(1) : item.cooling}
                </TableCell>
                <TableCell className="text-right font-mono">{item.cost}</TableCell>
                <TableCell className="text-right font-mono">{item.durability}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
