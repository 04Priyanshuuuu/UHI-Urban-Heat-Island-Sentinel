"use client";

import { useEffect, useState } from "react";
import { GeoJSON, MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { ImageOverlay } from "react-leaflet";

import type {
  LatLngBoundsExpression,
  LatLngExpression,
  Layer,
  PathOptions,
} from "leaflet";

import type {
  Feature,
  FeatureCollection,
  Geometry,
} from "geojson";

import { heatColor } from "@/components/dashboard/data";

const center: LatLngExpression = [23.0225, 72.5714];

const bounds: LatLngBoundsExpression = [
  [22.90, 72.40],
  [23.15, 72.75],
];

type HeatFeatureProperties = {
  neighborhood: string;
  temperature: number;
  heatIndex: number;
  priorityScore: number;
};

type HeatFeature = Feature<Geometry, HeatFeatureProperties>;

type HeatFeatureCollection = FeatureCollection<
  Geometry,
  HeatFeatureProperties
>;

export function HeatMap() {
  const [cityData, setCityData] =
    useState<HeatFeatureCollection | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadGeoJson() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/v1/heatmap"
        );

        const data = await response.json();

        setCityData(data.geojson);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadGeoJson();
  }, []);

  return (
    <div className="relative h-full min-h-[520px] w-full rounded-md overflow-hidden">

      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom
        style={{
          height: "100%",
          width: "100%",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cityData && (
  <>
    <GeoJSON
      key="thermal-layer"
      data={cityData}
      style={styleHeatFeature}
      onEachFeature={bindHeatTooltip}
    />

    <ImageOverlay
      url="http://127.0.0.1:8000/api/v1/raster-image"
      bounds={[
        [22.90, 72.40],
        [23.15, 72.75],
      ]}
      opacity={0.35}
    />
  </>
)}
      </MapContainer>

      {loading && (
        <div className="absolute inset-0 z-[999] flex items-center justify-center bg-slate-950/70 text-cyan-300">
          Loading Thermal Layer...
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-[999] flex items-center justify-center bg-red-950/70 text-red-300">
          Failed to load GeoJSON
        </div>
      )}

      <div className="absolute left-4 top-4 z-[999] rounded-md border border-cyan-300/20 bg-slate-900/80 px-3 py-2 text-xs">
        <div className="font-semibold text-cyan-300">
          GeoJSON Thermal Layer
        </div>

        <div className="text-cyan-100/70">
          Ahmedabad Surface Temperature
        </div>
      </div>

      <div className="absolute bottom-5 right-5 z-[999] rounded-md border border-cyan-300/20 bg-slate-900/80 p-3">

        <div className="flex">

          <div className="h-32 w-4 rounded bg-gradient-to-t from-cyan-400 via-lime-400 via-yellow-400 via-orange-500 to-red-600" />

          <div className="ml-2 flex h-32 flex-col justify-between text-[10px] text-white">
            <span>60°C</span>
            <span>50°C</span>
            <span>40°C</span>
            <span>30°C</span>
            <span>20°C</span>
          </div>

        </div>

      </div>

    </div>
  );
}

function styleHeatFeature(
  feature?: HeatFeature
): PathOptions {

  const temp = feature?.properties.temperature ?? 0;

  return {
    color: "#ffffff",
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.75,
    fillColor: heatColor(temp),
  };
}

function bindHeatTooltip(
  feature: HeatFeature,
  layer: Layer
) {
  const p = feature.properties;

  layer.bindTooltip(
    `
      <b>${p.neighborhood}</b><br/>
      Temperature : ${p.temperature.toFixed(1)} °C<br/>
      Heat Index : ${p.heatIndex}<br/>
      Priority : ${p.priorityScore}
    `,
    {
      sticky: true,
    }
  );
}