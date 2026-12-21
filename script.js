// Open-Meteo APIs (free, no API key, CORS-enabled)
const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

const WMO_MAP = {
  0:  { desc: "Clear sky",              icon: "☀️" },
  1:  { desc: "Mainly clear",           icon: "🌤️" },
  2:  { desc: "Partly cloudy",          icon: "⛅" },
  3:  { desc: "Overcast",               icon: "☁️" },
  45: { desc: "Fog",                    icon: "🌫️" },
  48: { desc: "Rime fog",               icon: "🌫️" },
  51: { desc: "Light drizzle",          icon: "🌦️" },
  53: { desc: "Moderate drizzle",       icon: "🌦️" },
  55: { desc: "Dense drizzle",          icon: "🌧️" },
  56: { desc: "Freezing drizzle",       icon: "🌧️" },
  57: { desc: "Dense freezing drizzle", icon: "🌧️" },
  61: { desc: "Slight rain",            icon: "🌧️" },
  63: { desc: "Moderate rain",          icon: "🌧️" },
  65: { desc: "Heavy rain",             icon: "🌧️" },
  66: { desc: "Freezing rain",          icon: "🌧️" },
  67: { desc: "Heavy freezing rain",    icon: "🌧️" },
  71: { desc: "Slight snow",            icon: "🌨️" },
  73: { desc: "Moderate snow",          icon: "🌨️" },
  75: { desc: "Heavy snow",             icon: "❄️" },
  77: { desc: "Snow grains",            icon: "🌨️" },
  80: { desc: "Slight rain showers",    icon: "🌦️" },
  81: { desc: "Moderate rain showers",  icon: "🌧️" },
  82: { desc: "Violent rain showers",   icon: "⛈️" },
  85: { desc: "Slight snow showers",    icon: "🌨️" },
  86: { desc: "Heavy snow showers",     icon: "❄️" },
  95: { desc: "Thunderstorm",           icon: "⛈️" },
  96: { desc: "Thunderstorm w/ hail",   icon: "⛈️" },
  99: { desc: "Heavy thunderstorm",     icon: "⛈️" },
};

function getWeatherInfo(code) {
  return WMO_MAP[code] || { desc: "Unknown", icon: "❓" };
}

/* ---------- DOM ---------- */
const cityInput      = document.getElementById("cityInput");
const searchBtn      = document.getElementById("searchBtn");
const locateBtn      = document.getElementById("locateBtn");
const suggestionsEl  = document.getElementById("suggestions");
const loadingEl      = document.getElementById("loading");
const errorEl        = document.getElementById("error");
const weatherContent = document.getElementById("weatherContent");

/* ---------- UI state helpers ---------- */
function showLoading() {
  loadingEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
  weatherContent.classList.add("hidden");
}

function hideLoading() {
  loadingEl.classList.add("hidden");
}

function showError(msg) {
  hideLoading();
  errorEl.textContent = "⚠️ " + msg;
  errorEl.classList.remove("hidden");
  weatherContent.classList.add("hidden");
}

/* ---------- Geocoding ---------- */
async function geocodeCity(city) {
  const params = new URLSearchParams({
    name: city,
    count: "5",
    language: "en",
    format: "json",
  });

  const res = await fetch(`${GEO_API}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Geocoding failed (HTTP ${res.status})`);
  }

  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`No results found for "${city}". Try a different spelling.`);
  }

  return data.results.map((r) => ({
    lat: r.latitude,
    lon: r.longitude,
    name: r.name,
    country: r.country || "",
    admin: r.admin1 || "",
    label: [r.name, r.admin1, r.country].filter(Boolean).join(", "),
  }));
}

/* ---------- Weather fetch ---------- */
async function fetchWeather(lat, lon, label) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
    timezone: "auto",
    forecast_days: "7",
  });

  const res = await fetch(`${WEATHER_API}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Weather API failed (HTTP ${res.status})`);
  }

  const data = await res.json();
  if (!data.current || !data.daily) {
    throw new Error("Incomplete weather data received.");
  }

  renderCurrent(data, label);
  renderForecast(data.daily);
  weatherContent.classList.remove("hidden");
  hideLoading();
}

/* ---------- Render current ---------- */
function renderCurrent(data, label) {
  const c = data.current;
  const u = data.current_units || {};
  const d = data.daily;

  document.getElementById("cityName").textContent = label;

  const now = new Date();
  const tz = data.timezone || undefined;

  const localTimeStr = now.toLocaleTimeString("en-US", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
  });
  const localDateStr = now.toLocaleDateString("en-US", {
    timeZone: tz,
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  document.getElementById("localTime").textContent =
    `${localDateStr} · ${localTimeStr}`;

  document.getElementById("currentTemp").textContent = Math.round(
    c.temperature_2m
  );

  document.getElementById("feelsLike").textContent =
    `${Math.round(c.apparent_temperature)}${u.apparent_temperature || "°C"}`;

  document.getElementById("humidity").textContent =
    `${c.relative_humidity_2m}${u.relative_humidity_2m || "%"}`;

  document.getElementById("windSpeed").textContent =
    `${Math.round(c.wind_speed_10m)} ${u.wind_speed_10m || "km/h"}`;

  document.getElementById("precip").textContent =
    `${c.precipitation ?? 0} ${u.precipitation || "mm"}`;

  const info = getWeatherInfo(c.weather_code);
  document.getElementById("weatherDesc").textContent = info.desc;
  document.getElementById("weatherIcon").textContent = info.icon;

  if (d && d.temperature_2m_max && d.temperature_2m_min) {
    document.getElementById("todayHigh").textContent =
      `${Math.round(d.temperature_2m_max[0])}°`;
    document.getElementById("todayLow").textContent =
      `${Math.round(d.temperature_2m_min[0])}°`;
  }
}

/* ---------- Render forecast ---------- */
function renderForecast(daily) {
  const grid = document.getElementById("forecastGrid");
  grid.innerHTML = "";

  for (let i = 0; i < daily.time.length; i++) {
    const date = new Date(daily.time[i] + "T00:00:00");
    const dayName =
      i === 0
        ? "Today"
        : date.toLocaleDateString("en-US", { weekday: "short" });
    const dateStr = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const info = getWeatherInfo(daily.weather_code[i]);

    const card = document.createElement("div");
    card.className = "forecast-card" + (i === 0 ? " today" : "");
    card.innerHTML = `
      <div class="fc-day">${dayName}</div>
      <div class="fc-date">${dateStr}</div>
      <div class="fc-icon">${info.icon}</div>
      <div class="fc-desc">${info.desc}</div>
      <div class="fc-temps">
        <span class="fc-max">${Math.round(daily.temperature_2m_max[i])}°</span>
        <span class="fc-min">${Math.round(daily.temperature_2m_min[i])}°</span>
      </div>
    `;
    grid.appendChild(card);
  }
}

/* ---------- Search by city ---------- */
async function searchCity(city) {
  const q = city.trim();
  if (!q) {
    showError("Please enter a city name.");
    return;
  }

  suggestionsEl.classList.add("hidden");
  showLoading();

  try {
    const results = await geocodeCity(q);
    if (results.length === 1) {
      const r = results[0];
      await fetchWeather(r.lat, r.lon, r.label);
    } else {
      showSuggestions(results);
      hideLoading();
    }
  } catch (err) {
    showError(err.message || "Something went wrong.");
  }
}

/* ---------- Suggestions dropdown ---------- */
function showSuggestions(results) {
  suggestionsEl.innerHTML = "";
  results.forEach((r) => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.innerHTML = `
      <span class="s-name">${r.name}</span>
      <span class="s-meta">${[r.admin, r.country].filter(Boolean).join(", ")}</span>
    `;
    item.addEventListener("click", async () => {
      suggestionsEl.classList.add("hidden");
      showLoading();
      try {
        await fetchWeather(r.lat, r.lon, r.label);
      } catch (e) {
        showError(e.message);
      }
    });
    suggestionsEl.appendChild(item);
  });
  suggestionsEl.classList.remove("hidden");
}

/* ---------- Geolocation ---------- */
function locateUser() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by your browser.");
    return;
  }

  suggestionsEl.classList.add("hidden");
  showLoading();

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        let label = "Your Location";

        try {
          const rev = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          if (rev.ok) {
            const j = await rev.json();
            const parts = [
              j.city || j.locality,
              j.principalSubdivision,
              j.countryName,
            ].filter(Boolean);
            if (parts.length) label = parts.join(", ");
          }
        } catch (_) {
          // ignore reverse geocoding failure
        }

        await fetchWeather(latitude, longitude, label);
      } catch (err) {
        showError("Failed to fetch weather for your location.");
      }
    },
    () => {
      showError("Location access denied. Please search by city name.");
    },
    { timeout: 10000, enableHighAccuracy: false }
  );
}

/* ---------- Events ---------- */
searchBtn.addEventListener("click", () => searchCity(cityInput.value));
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchCity(cityInput.value);
});
locateBtn.addEventListener("click", locateUser);

document.addEventListener("click", (e) => {
  if (!suggestionsEl.contains(e.target) && e.target !== cityInput) {
    suggestionsEl.classList.add("hidden");
  }
});

// Default city on load
window.addEventListener("DOMContentLoaded", () => {
  searchCity("Lucknow");
});
