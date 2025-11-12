import React from "react";

export default function RainOverlay({ count = 25 }) {
  const drops = Array.from({ length: count }).map((_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * -2;
    const dur = 0.8 + Math.random();
    return <div key={i} className="rain-drop" style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />;
  });
  return <div className="rain-overlay">{drops}</div>;
}
