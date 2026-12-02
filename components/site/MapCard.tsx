"use client";

import { useState } from "react";
import { campus } from "@/lib/khulna";
import Icon from "./Icons";

/** The campus on a map, loaded only when asked for. `wide`: 16:9 (the Contact page). */
export function MapFrame({ wide = false }: { wide?: boolean }) {
  const [map, setMap] = useState(false);
  const { lat, lon } = campus;
  return (
    <div className={`bf-mapframe ${wide ? "bf-mapframe-wide" : ""}`}>
      {map ? (
        <iframe title="Map of the KUET campus, Fulbarigate, Khulna" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.018}%2C${lat - 0.012}%2C${lon + 0.018}%2C${lat + 0.012}&layer=mapnik&marker=${lat}%2C${lon}`} />
      ) : (
        <>
          <button type="button" className="bf-btn" onClick={() => setMap(true)}><Icon name="map" />Show the map</button>
          <p>Map data from OpenStreetMap.</p>
        </>
      )}
    </div>
  );
}

/** The map with the campus address under it, and two ways into Google Maps (the About page). */
export default function MapCard() {
  const { lat, lon } = campus;
  return (
    <div className="bf-card">
      <MapFrame />
      <div className="bf-mapfoot">
        <p className="font-semibold"><span className="mr-1.5 inline-block align-[-3px] text-[var(--emerald)]"><Icon name="pin" size={18} /></span>Khulna University of Engineering & Technology (KUET)</p>
        <p className="text-[15px] text-muted">Fulbarigate, Khulna 9203, Bangladesh</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <a className="bf-btn bf-btn-sm" href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`} target="_blank" rel="noreferrer"><Icon name="directions" size={18} />Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span></a>
          <a className="bf-btn bf-btn-sm bf-btn-line" href={`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`} target="_blank" rel="noreferrer">Open in Google Maps<Icon name="out" size={17} /><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </div>
  );
}
