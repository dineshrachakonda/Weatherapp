const BASE =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";
const KEY = import.meta.env.VITE_VC_KEY || import.meta.env.REACT_APP_VC_KEY;

export async function fetchCityTimeline(city, unitGroup = "metric") {
  const url = `${BASE}/${encodeURIComponent(
    city
  )}?unitGroup=${unitGroup}&key=${KEY}&contentType=json`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather API error: ${res.statusText}`);
  const data = await res.json();

  return {
    resolvedAddress: data.resolvedAddress || city,
    current: data.currentConditions,
    hours: data.days?.[0]?.hours || [],
  };
}
