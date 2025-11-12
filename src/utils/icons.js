const MAP = {
  "partly-cloudy-day": {
    icon: "https://i.ibb.co/PZQXH8V/27.png",
    bg: "https://i.ibb.co/qNv7NxZ/pc.webp",
  },
  "partly-cloudy-night": {
    icon: "https://i.ibb.co/Kzkk59k/15.png",
    bg: "https://i.ibb.co/RDfPqXz/pcn.jpg",
  },
  rain: {
    icon: "https://i.ibb.co/kBd2NTS/39.png",
    bg: "https://i.ibb.co/h2p6Yhd/rain.webp",
  },
  "clear-day": {
    icon: "https://i.ibb.co/rb4rrJL/26.png",
    bg: "https://i.ibb.co/WGry01m/cd.jpg",
  },
  "clear-night": {
    icon: "https://i.ibb.co/1nxNGHL/10.png",
    bg: "https://i.ibb.co/kqtZ1Gx/cn.jpg",
  },
};

const FALLBACK = {
  icon: "https://i.ibb.co/rb4rrJL/26.png",
  bg: "https://i.ibb.co/qNv7NxZ/pc.webp",
};

export function getAssetsForCondition(cond) {
  if (!cond) return FALLBACK;
  const key = cond.toLowerCase();
  if (key.includes("partly-cloudy") || key.includes("partly cloudy")) {
    return MAP["partly-cloudy-day"];
  }
  if (key.includes("clear-night") || key.includes("night")) {
    return MAP["clear-night"];
  }
  if (key.includes("clear") || key.includes("sun")) {
    return MAP["clear-day"];
  }
  if (key.includes("rain") || key.includes("drizzle") || key.includes("shower") || key.includes("storm")) {
    return MAP["rain"];
  }
  return FALLBACK;
}
