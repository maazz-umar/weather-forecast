# 🌤️ Weather Forecast Web App

A modern, fully responsive weather forecasting web application built with pure **HTML, CSS, and Vanilla JavaScript**. It uses the free **Open-Meteo public API** and requires **no API keys**, making it perfect for static hosting on **GitHub Pages**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

---

## ✨ Features

- **Global City Search** — Search weather by city name anywhere in the world with autocomplete suggestions.
- **Current Location Support** — One-click geolocation to fetch weather for your current position, including reverse-geocoded city names.
- **Current Weather Hero Card** — Displays temperature, weather condition, feels-like temperature, humidity, wind speed, and precipitation.
- **7-Day Forecast** — Clean grid showing daily high/low temperatures, weather icons, and descriptions.
- **Local Time Sync** — Automatically displays the local date and time for the searched city's timezone.
- **Fully Responsive Design** — Mobile-first layout that adapts seamlessly from small phones to large desktop screens.
- **No API Key Required** — Powered by Open-Meteo, completely free and CORS-friendly.
- **Zero Dependencies** — No frameworks, no build tools, no npm. Pure static files.

---

## 🚀 Live Demo

> Replace `<your-username>` and `<repo-name>` with your actual GitHub details.

**Live URL:** `https://<your-username>.github.io/<repo-name>/`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure |
| **CSS3** | Custom properties, Flexbox, CSS Grid, responsive media queries |
| **Vanilla JavaScript (ES6+)** | Fetch API, async/await, DOM manipulation |
| **Open-Meteo Geocoding API** | Convert city names to latitude/longitude |
| **Open-Meteo Weather API** | Current weather + 7-day forecast data |
| **BigDataCloud API** | Free reverse geocoding for the "Use My Location" feature |
| **Google Fonts (Inter)** | Clean, modern typography |

---

## 📂 Project Structure

```text
weather-app/
├── index.html      # Main HTML structure
├── style.css       # Responsive styling and layout
├── script.js       # Application logic and API integration
└── README.md       # Project documentation
```

---

## 🔌 APIs Used

### 1. Open-Meteo Geocoding API
Converts a city name into latitude and longitude coordinates.

```http
GET https://geocoding-api.open-meteo.com/v1/search?name=Lucknow&count=5&language=en&format=json
```

### 2. Open-Meteo Forecast API
Fetches current weather and a 7-day daily forecast using coordinates.

```http
GET https://api.open-meteo.com/v1/forecast?latitude=26.85&longitude=80.95&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=7
```

### 3. BigDataCloud Reverse Geocoding API
Used only when the user clicks the 📍 location button, to convert coordinates back into a readable city name.

```http
GET https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=26.85&longitude=80.95&localityLanguage=en
```

> **Note:** All APIs are free and require no authentication keys.

---

## 🎨 UI Design Highlights

- **Gradient Hero Card** — Blue gradient with a glassmorphism pill for high/low temperatures.
- **Metric Cards** — Four clean cards for feels-like, humidity, wind, and precipitation with hover lift effects.
- **Forecast Grid** — Auto-fit grid (`repeat(auto-fit, minmax(118px, 1fr))`) that automatically adjusts column count.
- **Loading Spinner** — Animated CSS spinner while API requests are in flight.
- **Error States** — Clear, user-friendly error banners instead of silent failures.
- **Autocomplete Dropdown** — Appears when multiple cities match the search query.

---

## 💻 Running Locally

Because the app uses `fetch()` to call external APIs, it's best to run it through a local web server rather than opening `index.html` directly via `file://`.

### Option 1: VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. Visit `http://127.0.0.1:5500`.

### Option 2: Python HTTP Server
```bash
# Python 3
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

### Option 3: Node.js
```bash
npx serve .
```

---

## 🌍 Deploying to GitHub Pages

### Step 1: Create a GitHub Repository
Create a new public repository on GitHub (e.g., `weather-app`).

### Step 2: Push Your Code
```bash
git init
git add .
git commit -m "Initial commit: Weather Forecast App"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click **Settings** → **Pages**.
3. Under **Build and deployment**:
  - **Source:** `Deploy from a branch`
  - **Branch:** `main` / `/ (root)`
4. Click **Save**.

### Step 4: Access Your Site
Wait 1–10 minutes for the first deployment. Your site will be available at:

```text
https://<your-username>.github.io/<repo-name>/
```

You can monitor deployment progress in the repository's **Actions** tab.

---

## 🔧 Updating After Pushing

If you push changes and the browser still shows old code, GitHub Pages or your browser may be caching the old files.

### Fix 1: Bypass Browser Cache
Add a version query string to your CSS and JS references in `index.html`:

```html
<link rel="stylesheet" href="style.css?v=2">
<script src="script.js?v=2"></script>
```

### Fix 2: Force Refresh
- **Windows:** `Ctrl + Shift + R`
- **Mac:** `Cmd + Shift + R`
- Or test in an **Incognito / Private** window.

### Fix 3: Verify Deployment
Go to the repository's **Actions** tab and confirm the latest `pages build and deployment` workflow completed successfully for your latest commit.

---

## 🐛 Troubleshooting

### Issue: Search returns nothing / page stays blank

**Cause:** Silent JavaScript errors or cached old scripts.

**Solution:**
1. Open DevTools (`F12`) → **Console** tab.
2. Look for red error messages.
3. Ensure all API URLs use `https://` (GitHub Pages enforces HTTPS).
4. Add `?v=2` to the `script.js` reference to bypass cache.

### Issue: 404 on assets (CSS/JS not loading)

**Cause:** Absolute paths like `/style.css` fail on GitHub Pages project sites.

**Solution:** Use relative paths:
```html
<link rel="stylesheet" href="style.css">
<script src="script.js"></script>
```

### Issue: Geolocation button does nothing

**Cause:** Browser blocks geolocation on non-HTTPS origins or the user denied permission.

**Solution:** Ensure the site is served over HTTPS (GitHub Pages does this automatically) and allow location access when prompted.

### Issue: `Failed to fetch` in console

**Cause:** Network issue, API rate limit, or Mixed Content blocking.

**Solution:**
- Verify all `fetch` URLs start with `https://`.
- Check your network connection.
- Try searching a different city to rule out geocoding failures.

---

## 🧠 How It Works (Code Flow)

1. **User enters a city name** → `searchCity()` is called.
2. **Geocoding** → `geocodeCity()` queries the Open-Meteo Geocoding API.
  - If multiple matches exist, a suggestion dropdown is rendered.
  - If one match exists, weather is fetched immediately.
3. **Weather Fetch** → `fetchWeather(lat, lon, label)` requests current + 7-day data.
4. **Rendering** → `renderCurrent()` and `renderForecast()` populate the DOM.
5. **Geolocation Flow** → `locateUser()` uses `navigator.geolocation`, then reverse-geocodes the coordinates to a city name via BigDataCloud before fetching weather.

---

## 🔄 WMO Weather Codes

The app maps Open-Meteo's WMO weather codes to human-readable descriptions and emojis:

| Code | Description | Icon |
|---|---|---|
| 0 | Clear sky | ☀️ |
| 1 | Mainly clear | 🌤️ |
| 2 | Partly cloudy | ⛅ |
| 3 | Overcast | ☁️ |
| 45 / 48 | Fog / Rime fog | 🌫️ |
| 51–55 | Drizzle | 🌦️ / 🌧️ |
| 61–65 | Rain | 🌧️ |
| 71–75 | Snow | 🌨️ / ❄️ |
| 80–82 | Rain showers | 🌦️ / ⛈️ |
| 95–99 | Thunderstorm | ⛈️ |

---

## 📝 License

This project is open-source and available under the **MIT License**. Feel free to use, modify, and distribute it.

---

## 🙏 Acknowledgements

- [Open-Meteo](https://open-meteo.com/) — Free weather API
- [BigDataCloud](https://www.bigdatacloud.com/) — Free reverse geocoding
- [Google Fonts](https://fonts.google.com/) — Inter typeface
