import React from "react";
import { tempSymbol, timeLabelFromHour } from "../utils/format";
import { getAssetsForCondition } from "../utils/icons";

function WeekDayLabel(dateStrOrEpoch) {
  if (!dateStrOrEpoch) return "";
  const d = typeof dateStrOrEpoch === "number"
    ? new Date(dateStrOrEpoch * 1000)
    : new Date(dateStrOrEpoch);
  return d.toLocaleDateString(undefined, { weekday: "short" });
}

export default function HourlyGrid({ hours = [], days = [], units, view = "today" }) {
  if (view === "week") {
    // Prefer server-provided days. If not enough days, try to build from hours
    let week = Array.isArray(days) ? days.slice() : [];

    if (week.length < 7 && Array.isArray(hours) && hours.length > 0) {
      const byDate = {};
      hours.forEach(h => {
        const epoch = h.datetimeEpoch ?? h.time ?? h.dt ?? null;
        const dtStr = epoch
          ? new Date(epoch * (epoch > 1e12 ? 1 : 1000)).toISOString().slice(0, 10)
          : (h.datetime ? String(h.datetime).slice(0,10) : null);
        if (!dtStr) return;
        if (!byDate[dtStr]) byDate[dtStr] = { temps: [], icons: [], raw: [] };
        byDate[dtStr].temps.push(Number(h.temp ?? h.temperature ?? h.value ?? 0));
        const icon = (h.icon || h.iconPhrase || h.conditions || h.condition || "").toString();
        if (icon) byDate[dtStr].icons.push(icon);
        byDate[dtStr].raw.push(h);
      });

      const built = Object.keys(byDate).slice(0, 7).map(dateKey => {
        const bucket = byDate[dateKey];
        const max = Math.round(Math.max(...bucket.temps));
        const min = Math.round(Math.min(...bucket.temps));
        const counts = bucket.icons.reduce((acc, k) => { acc[k] = (acc[k] || 0) + 1; return acc; }, {});
        const repIcon = Object.keys(counts).sort((a,b) => counts[b] - counts[a])[0] ?? "";
        return {
          datetime: dateKey,
          tempmax: max,
          tempmin: min,
          icon: repIcon,
          conditions: repIcon
        };
      });

      // merge built and server days, preferring server days first
      week = week.concat(built).slice(0, 7);
    }

    // pad up to 7 by repeating last known day (safe fallback)
    if (week.length > 0 && week.length < 7) {
      const last = week[week.length - 1];
      while (week.length < 7) {
        week.push({ ...last, datetime: `${last.datetime || "pad"}-${week.length}` });
      }
    }

    if (week.length === 0) {
      return <div className="text-muted">No weekly data available for this location.</div>;
    }

    return (
      <div className="d-flex flex-wrap gap-3">
        {week.map((day, i) => {
          const cond = (day.icon || day.conditions || day.iconPhrase || "").toString();
          const assets = getAssetsForCondition(cond);
          const dateKey = day.datetime || day.datetimeEpoch || day.date || "";
          const label = WeekDayLabel(dateKey);
          const tempMax = Math.round(day.tempmax ?? day.tempMax ?? day.maxTemp ?? day.temp ?? 0);
          const tempMin = Math.round(day.tempmin ?? day.tempMin ?? day.minTemp ?? 0);

          return (
            <div className="card text-center p-3" style={{ minWidth: 120 }} key={i}>
              <div className="small mb-2">{label}</div>
              <img src={assets.icon} alt={cond} style={{ width: 46, height: 46 }} />
              <div className="fw-bold mt-2">{tempMax}{tempSymbol(units)}</div>
              <div className="small text-muted">Min {tempMin}{tempSymbol(units)}</div>
            </div>
          );
        })}
      </div>
    );
  }

  // today (hourly)
  const list = Array.isArray(hours) ? hours.slice(0, 12) : [];
  if (list.length === 0) {
    return <div className="text-muted">No hourly data available.</div>;
  }

  return (
    <div className="hourly-grid">
      {list.map((hour, i) => {
        const cond = (hour.icon || hour.iconPhrase || hour.conditions || "").toString();
        const assets = getAssetsForCondition(cond);
        return (
          <div className="hour-tile card text-center p-2" style={{ minWidth: 110 }} key={i}>
            <div className="small mb-1">{timeLabelFromHour(hour)}</div>
            <img src={assets.icon} alt="icon" style={{ width: 38, height: 38 }} />
            <div className="fw-bold mt-1">{Math.round(hour.temp)}{tempSymbol(units)}</div>
          </div>
        );
      })}
    </div>
  );
}
