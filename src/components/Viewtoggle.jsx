import React from "react";

export default function ViewToggle({ activeView, onChange }) {
  return (
    <div className="btn-group" role="group">
      <button
        type="button"
        className={`btn ${activeView === "today" ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => onChange("today")}
      >
        Today
      </button>
      <button
        type="button"
        className={`btn ${activeView === "week" ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => onChange("week")}
      >
        Week
      </button>
    </div>
  );
}
