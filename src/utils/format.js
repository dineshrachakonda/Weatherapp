export function tempSymbol(units) {
  return units === "metric" ? "°C" : "°F";
}

export function timeLabelFromHour(hourObj) {
  if (!hourObj) return "";
  const epoch = hourObj.datetimeEpoch || 0;
  const date = new Date(epoch * 1000);
  let h = date.getHours();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:00 ${ampm}`;
}
