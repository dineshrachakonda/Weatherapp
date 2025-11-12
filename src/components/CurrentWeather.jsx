import React from "react";
import { tempSymbol } from "../utils/format";

export default function CurrentWeather({ current, units, iconUrl }) {
  if (!current) return null;
  return (
    <div className="current-card">
      <div className="current-top">
        <div>
          <h2>{Math.round(current.temp)}{tempSymbol(units)}</h2>
          <p>{current.conditions}</p>
        </div>
        <img src={iconUrl} alt="icon" width={70} />
      </div>
      <div className="current-stats">
        <p>Feels like: {current.feelslike}{tempSymbol(units)}</p>
        <p>Wind: {current.windspeed} km/h</p>
      </div>
    </div>
  );
}
