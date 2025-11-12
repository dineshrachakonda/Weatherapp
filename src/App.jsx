import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import UnitToggle from "./components/UnitToggle";
import Sidebar from "./components/Sidebar";
import HourlyGrid from "./components/HourlyGrid";
import Highlights from "./components/Highlights";
import Loader from "./components/Loader";
import RainOverlay from "./components/RainOverlay";
import ViewToggle from "./components/ViewToggle";
import { fetchCityTimeline } from "./api/weather";
import { getAssetsForCondition } from "./utils/icons";

export default function App() {
  const [city, setCity] = useState("Hyderabad");
  const [units, setUnits] = useState("metric");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("today");

  useEffect(() => {
    loadWeather(city, units);
  }, [city, units]);

  async function loadWeather(cityName, unitGroup) {
    setLoading(true);
    setError("");
    try {
      const res = await fetchCityTimeline(cityName, unitGroup);
      console.log("weather response:", res);

      const cond = (res.current?.icon || res.current?.conditions || "").toString();
      const assets = getAssetsForCondition(cond);
      res.backgroundUrl = assets.bg;
      res.iconUrl = assets.icon;
      res.isRaining = /rain|shower|drizzle|storm/i.test(cond);

      // normalize hours from several possible keys
      const hours = res.hours ?? res.hourly ?? res.timelines?.[0]?.intervals ?? [];

      // prefer server-provided days, fallback to daily or timelines variant
      let days = res.days ?? res.daily ?? res.tdays ?? res.timelines?.[0]?.days ?? [];

      // if days missing, build from hours (this will be used by HourlyGrid too)
      if ((!Array.isArray(days) || days.length === 0) && Array.isArray(hours) && hours.length > 0) {
        const byDate = {};
        hours.forEach(h => {
          const epoch = h.datetimeEpoch ?? h.time ?? h.dt ?? null;
          const dtStr =
            epoch ? new Date(epoch * (epoch > 1e12 ? 1 : 1000)).toISOString().slice(0, 10)
                  : (h.datetime ? String(h.datetime).slice(0,10) : null);
          if (!dtStr) return;
          if (!byDate[dtStr]) byDate[dtStr] = { temps: [], icons: [], rawHours: [] };
          byDate[dtStr].temps.push(Number(h.temp ?? h.temperature ?? h.value ?? 0));
          const icon = (h.icon || h.iconPhrase || h.conditions || h.condition || "").toString();
          if (icon) byDate[dtStr].icons.push(icon);
          byDate[dtStr].rawHours.push(h);
        });

        days = Object.keys(byDate).slice(0, 14).map(dateKey => {
          const bucket = byDate[dateKey];
          const max = Math.max(...bucket.temps);
          const min = Math.min(...bucket.temps);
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
      }

      // attach normalized arrays for the rest of app
      res._hours = Array.isArray(hours) ? hours : [];
      res._days = Array.isArray(days) ? days : [];

      setData(res);
    } catch (err) {
      setError("Could not load weather. Try another city.");
      setData(null);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(newCity) {
    setCity(newCity);
  }

  function toggleUnits() {
    setUnits(units === "metric" ? "us" : "metric");
  }

  const hours = data?._hours ?? data?.hours ?? data?.hourly ?? [];
  const days = data?._days ?? data?.days ?? data?.daily ?? [];

  return (
    <div className="app-root d-flex align-items-center justify-content-center">
      {data?.isRaining && <RainOverlay count={25} />}
      <div
        className="bg-overlay"
        style={{
          backgroundImage: data?.backgroundUrl ? `url(${data.backgroundUrl})` : "none",
        }}
      />
      <div className="container-xl">
        <div className="card shadow-lg weather-card">
          <div className="row g-0">
            <aside className="col-md-4 left-panel p-4">
              <SearchBar onSearch={handleSearch} />
              {loading ? (
                <Loader />
              ) : (
                <Sidebar
                  current={data?.current}
                  city={data?.resolvedAddress}
                  iconUrl={data?.iconUrl}
                  units={units}
                />
              )}
            </aside>

            <main className="col-md-8 right-panel p-4">
              <div className="d-flex justify-content-between align-items-center mb-3 controls">
                <ViewToggle activeView={activeView} onChange={setActiveView} />
                <UnitToggle units={units} onToggle={toggleUnits} />
              </div>

              {error && <div className="alert alert-warning">{error}</div>}

              {!error && !loading && data && (
                <>
                  <HourlyGrid
                    hours={hours}
                    days={days}
                    units={units}
                    view={activeView}
                  />

                  {/* Always render highlights below the grid (both Today and Week) */}
                  <h5 className="mt-3 section-title">Today's Highlights</h5>
                  <Highlights current={data.current} />
                </>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
