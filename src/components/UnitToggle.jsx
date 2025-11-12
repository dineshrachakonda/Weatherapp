import React from "react";

export default function UnitToggle({ units, onToggle }) {
  return (
    <div className="btn-group" role="group">
      <button
        type="button"
        className={`btn ${units === "metric" ? "btn-dark" : "btn-outline-dark"}`}
        onClick={onToggle}
      >
        °C
      </button>
      <button
        type="button"
        className={`btn ${units === "us" ? "btn-dark" : "btn-outline-dark"}`}
        onClick={onToggle}
      >
        °F
      </button>
    </div>
  );
}
