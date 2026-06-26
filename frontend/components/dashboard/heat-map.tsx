"use client";

import { useEffect, useState } from "react";
import { GeoJSON, MapContainer, TileLayer } from "react-leaflet";
import type { LatLngBoundsExpression, LatLngExpression, Layer, PathOptions } from "leaflet";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { heatColor } from "@/components/dashboard/data";

const center: LatLngExpression = [23.0225, 72.5714];
const bounds: LatLngBoundsExpression = [
  [22.962, 72.488],
  [23.082, 72.657]
];

type HeatFeatureProperties = {
  neighborhood: string;
  temperature: number;
  heatIndex: number;
  priorityScore: number;
};

type HeatFeature = Feature<Geometry, HeatFeatureProperties>;
type HeatFeatureCollection = FeatureCollection<Geometry, HeatFeatureProperties>;

export function HeatMap() {
  const [cityData, setCityData] = useState<HeatFeatureCollection | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadGeoJson() {
      const response = await fetch(
  "http://127.0.0.1:8000/api/v1/heatmap"
);

const data = await response.json();

if (isMounted) {
  setCityData(data.geojson);
}
      
    }

    loadGeoJson().catch(() => {
      if (isMounted) {
        setCityData(null);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative h-full">
      <MapContainer
        center={center}
        zoom={12}
        minZoom={11}
        maxZoom={14}
        scrollWheelZoom
        bounds={bounds}
        className="z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {cityData ? (
          <GeoJSON
            key="uhi-city-geojson"
            data={cityData}
            style={styleHeatFeature}
            onEachFeature={bindHeatTooltip}
          />
        ) : null}
      </MapContainer>

      <div className="pointer-events-none absolute inset-0 z-[450] bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,8,23,0.34)_100%)]" />
      <div className="absolute left-4 top-4 z-[500] rounded-md border border-cyan-300/25 bg-slate-950/80 px-3 py-2 text-xs shadow-glow backdrop-blur">
        <div className="flex items-center gap-2 font-semibold text-cyan-50">
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
          GeoJSON Thermal Layer
        </div>
        <p className="mt-1 text-cyan-100/60">Neighborhood polygons | Surface C</p>
      </div>
      <div className="absolute bottom-5 right-5 z-[500] flex items-end gap-2 rounded-md border border-cyan-300/25 bg-slate-950/80 p-3 shadow-glow backdrop-blur">
        <div className="h-36 w-4 rounded-sm bg-gradient-to-t from-cyan-400 via-lime-400 via-yellow-300 via-orange-500 to-red-600" />
        <div className="flex h-36 flex-col justify-between text-[10px] font-semibold text-cyan-50">
          <span>60</span>
          <span>50</span>
          <span>40</span>
          <span>30</span>
          <span>20</span>
        </div>
        <p className="writing-mode-vertical text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/55">
          Surface Temp
        </p>
      </div>
    </div>
  );
}

function styleHeatFeature(feature?: HeatFeature): PathOptions {
  const temperature = feature?.properties.temperature ?? 0;
  const color = heatColor(temperature);

  return {
    color: "#dffbff",
    fillColor: color,
    fillOpacity: temperature > 53 ? 0.74 : temperature > 47 ? 0.66 : 0.56,
    opacity: 0.52,
    weight: 1.4
  };
}

function bindHeatTooltip(feature: HeatFeature, layer: Layer) {
  const properties = feature.properties;

  layer.bindTooltip(
    `<div class="space-y-1">
      <div class="font-semibold text-cyan-50">${properties.neighborhood}</div>
      <div>Temperature: <span class="font-mono">${properties.temperature.toFixed(1)} C</span></div>
      <div>Heat Index: <span class="font-mono">${properties.heatIndex.toFixed(1)}</span></div>
      <div>Priority Score: <span class="font-mono">${properties.priorityScore}</span></div>
    </div>`,
    {
      className: "sentinel-tooltip",
      direction: "top",
      sticky: true
    }
  );
}
