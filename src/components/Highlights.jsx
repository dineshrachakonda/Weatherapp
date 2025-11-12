import React from "react";

function fmtTime(value) {
  if (!value) return "-";
  if (typeof value === "string" && value.includes(":")) return value;
  const num = Number(value);
  const date = num > 1e12 ? new Date(num) : new Date(num * 1000);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Highlights({ current }) {
  if (!current) return null;

  const humidity = current.humidity ? `${current.humidity}%` : "N/A";
  const windSpeed = current.windspeed ? `${current.windspeed} km/h` : "N/A";
  const uvIndex = current.uvindex ?? "N/A";
  const visibility = current.visibility ?? current.visibilityKm ?? "N/A";
  const airQuality =
    current.airquality ??
    current.air_quality ??
    current.aqi ??
    current.aqi_us ??
    "Good";

  const sunrise = fmtTime(current.sunrise ?? current.sunriseEpoch ?? current.sunriseLocalEpoch);
  const sunset = fmtTime(current.sunset ?? current.sunsetEpoch ?? current.sunsetLocalEpoch);

  return (
    <div className="highlights-grid">
      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">Humidity</div>
        <div className="mt-2">{humidity}</div>
      </div>

      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">Wind Speed</div>
        <div className="mt-2">{windSpeed}</div>
      </div>

      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">UV Index</div>
        <div className="mt-2">{uvIndex}</div>
      </div>

      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">Sunrise & Sunset</div>
        <div className="mt-2">🌅 {sunrise} <br /> 🌇 {sunset}</div>
      </div>

      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">Visibility</div>
        <div className="mt-2">{visibility} km</div>
      </div>

      <div className="highlight-card card p-3 h-100">
        <div className="fw-semibold">Air Quality</div>
        <div className="mt-2">{airQuality}</div>
      </div>
    </div>
  );
}
