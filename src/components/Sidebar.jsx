import React from "react";
import { tempSymbol } from "../utils/format";

export default function Sidebar({ current, city, iconUrl, units = "metric" }) {
  if (!current) {
    return (
      <aside className="text-center p-4 left-panel">
        <div className="display-1 text-muted">--</div>
      </aside>
    );
  }

  const dateText = new Date((current.datetimeEpoch || Date.now() / 1000) * 1000).toLocaleString();
  const safeCity = String(city ?? "").replace(/[;\n\r]+/g, " ").trim();

  return (
    <aside className="text-start position-relative left-panel">
      <div>
        <div className="h1 mb-0">{Math.round(current.temp)}{tempSymbol(units)}</div>
        <div className="text-muted">{current.conditions}</div>
      </div>

      <div className="bg-light rounded-3 p-3 mb-3 mt-3">
        <div>Feels like: {Math.round(current.feelslike)}{tempSymbol(units)}</div>
        <div style={{ marginTop: 8 }}>Wind: {current.windspeed} {units === "metric" ? "kph" : "mph"}</div>
        <div style={{ marginTop: 8 }}>Humidity: {Math.round(current.humidity)}%</div>
      </div>

      <div style={{ height: 12 }} />

      <div className="meta-overlay">
        <div className="meta-left">
          <div className="meta-city">{safeCity}</div>
          <div className="meta-cond">{current.conditions}</div>
          <div className="meta-precip">Precip: {current.precipprob ?? 0}%</div>
        </div>
        <div className="meta-right">
          <div className="meta-date">{dateText}</div>
        </div>
      </div>
    </aside>
  );
}
