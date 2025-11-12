export async function fetchCityTimeline(cityName, unitGroup = "metric") {
  const key = "EJ6UBL2JEQGYB3AA4ENASN62J";
  const unitParam = unitGroup === "us" ? "us" : "metric";
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
    cityName
  )}?unitGroup=${unitParam}&key=${key}&contentType=json`;
  const res = await fetch(url);
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Weather fetch failed: ${res.status} ${txt}`);
  }
  return res.json();
}
