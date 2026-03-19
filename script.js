/* =============================================
   PROJECT 5 — WEATHER DASHBOARD
   script.js
   ============================================= */

// ── CONFIG ──
// Get a FREE API key at https://openweathermap.org/api
// Replace 'YOUR_API_KEY' with your actual key for live data
const API_KEY   = 'YOUR_API_KEY';
const DEMO_MODE = (API_KEY === 'YOUR_API_KEY');

// ── WEATHER ICONS MAP ──
const WEATHER_ICONS = {
  Clear:        '☀️',
  Clouds:       '⛅',
  Rain:         '🌧',
  Drizzle:      '🌦',
  Thunderstorm: '⛈',
  Snow:         '❄️',
  Mist:         '🌫',
  Fog:          '🌫',
  Haze:         '🌫',
  Smoke:        '🌫',
  default:      '🌡'
};

// ── MOCK DATA (demo mode) ──
const MOCK_DATA = {
  'mumbai':    { name:'Mumbai',   country:'IN', temp:32, feels:37, min:28, max:35, desc:'Humid and hazy',  icon:'🌫', humidity:82, wind:4.2, windDir:'SW', pressure:1005, vis:5,  uv:8,  sunrise:'06:12 AM', sunset:'06:48 PM' },
  'london':    { name:'London',   country:'GB', temp:13, feels:10, min:9,  max:15, desc:'Partly cloudy',   icon:'⛅', humidity:74, wind:6.8, windDir:'W',  pressure:1012, vis:10, uv:2,  sunrise:'06:58 AM', sunset:'05:22 PM' },
  'new york':  { name:'New York', country:'US', temp:18, feels:16, min:13, max:21, desc:'Clear sky',       icon:'☀️', humidity:52, wind:5.1, windDir:'SW', pressure:1018, vis:16, uv:5,  sunrise:'06:44 AM', sunset:'06:31 PM' },
  'tokyo':     { name:'Tokyo',    country:'JP', temp:22, feels:21, min:17, max:24, desc:'Mostly clear',    icon:'🌤', humidity:60, wind:3.0, windDir:'SE', pressure:1016, vis:20, uv:4,  sunrise:'05:35 AM', sunset:'06:12 PM' },
  'dubai':     { name:'Dubai',    country:'AE', temp:39, feels:44, min:30, max:41, desc:'Sunny and hot',   icon:'☀️', humidity:38, wind:4.5, windDir:'NW', pressure:1004, vis:20, uv:11, sunrise:'06:00 AM', sunset:'06:50 PM' },
  'paris':     { name:'Paris',    country:'FR', temp:16, feels:14, min:11, max:18, desc:'Light rain',      icon:'🌧', humidity:78, wind:7.2, windDir:'SW', pressure:1008, vis:8,  uv:1,  sunrise:'07:06 AM', sunset:'05:42 PM' },
  'chennai':   { name:'Chennai',  country:'IN', temp:33, feels:38, min:27, max:35, desc:'Hot and sunny',   icon:'☀️', humidity:75, wind:3.8, windDir:'SE', pressure:1007, vis:10, uv:9,  sunrise:'06:05 AM', sunset:'06:22 PM' },
};

// ── DOM ELEMENTS ──
const cityInput       = document.getElementById('cityInput');
const searchBtn       = document.getElementById('searchBtn');
const locateBtn       = document.getElementById('locateBtn');
const weatherContainer= document.getElementById('weatherContainer');
const emptyState      = document.getElementById('emptyState');

// ── UV INDEX CLASS ──
function uvClass(uv) {
  if (uv <= 2) return 'uv-low';
  if (uv <= 5) return 'uv-mid';
  return 'uv-high';
}
function uvLabel(uv) {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  return 'High';
}

// ── SHOW LOADING ──
function showLoading() {
  weatherContainer.innerHTML = `
    <div class="loading">
      <div class="loader"></div>
      <div>Fetching weather data…</div>
    </div>`;
}

// ── SHOW ERROR ──
function showError(message) {
  weatherContainer.innerHTML = `
    <div class="error-card">
      <div class="error-icon">⚠️</div>
      <div class="error-msg">${message}</div>
      <div class="error-hint">Please check the city name and try again.</div>
    </div>`;
}

// ── RENDER WEATHER CARD ──
function renderWeather(d, isDemo) {
  const uvC = (typeof d.uv === 'number') ? uvClass(d.uv) : 'uv-mid';
  const uvL = (typeof d.uv === 'number') ? uvLabel(d.uv) : '—';
  const uvV = (typeof d.uv === 'number') ? d.uv : '—';

  weatherContainer.innerHTML = `
    ${isDemo ? `<div class="demo-banner">⚡ Demo mode — showing mock data for "${d.name}". Add your API key in script.js for live data.</div>` : ''}
    <div class="weather-main">
      <div class="weather-hero">
        <div>
          <div class="city-name">${d.name}</div>
          <div class="country">${d.country} &nbsp;·&nbsp; Updated just now</div>
          <div class="weather-desc-row"><span>${d.icon}</span>${d.desc}</div>
        </div>
        <div class="temp-display">
          <div class="temp-big">${d.temp}<span class="temp-unit">°C</span></div>
          <div class="temp-feels">Feels like ${d.feels}°C</div>
          <div class="temp-range">↓ ${d.min}°C &nbsp; ↑ ${d.max}°C</div>
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-cell">
          <div class="stat-icon">💧</div>
          <div class="stat-val">${d.humidity}%</div>
          <div class="stat-lbl">Humidity</div>
        </div>
        <div class="stat-cell">
          <div class="stat-icon">💨</div>
          <div class="stat-val">${d.wind} m/s</div>
          <div class="stat-lbl">Wind · ${d.windDir}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-icon">🔵</div>
          <div class="stat-val">${d.pressure}</div>
          <div class="stat-lbl">hPa · Pressure</div>
        </div>
      </div>

      <div class="extra-row">
        <div class="extra-cell">
          <div class="extra-val">${d.vis} km</div>
          <div class="extra-lbl">Visibility</div>
        </div>
        <div class="extra-cell">
          <div class="extra-val">
            <span class="uv-badge ${uvC}">${uvV} · ${uvL}</span>
          </div>
          <div class="extra-lbl">UV Index</div>
        </div>
        <div class="extra-cell">
          <div class="extra-val">${d.min}°C</div>
          <div class="extra-lbl">Min Temp</div>
        </div>
        <div class="extra-cell">
          <div class="extra-val">${d.max}°C</div>
          <div class="extra-lbl">Max Temp</div>
        </div>
      </div>

      <div class="sun-row">
        <div class="sun-item">
          <div class="sun-icon">🌅</div>
          <div><div class="sun-time">${d.sunrise}</div><div class="sun-label">Sunrise</div></div>
        </div>
        <div class="sun-item">
          <div class="sun-icon">🌇</div>
          <div><div class="sun-time">${d.sunset}</div><div class="sun-label">Sunset</div></div>
        </div>
      </div>
    </div>`;
}

// ── DEMO MODE ──
function renderDemo(city) {
  const key = city.toLowerCase().trim();
  const d   = MOCK_DATA[key] || {
    name:     city.charAt(0).toUpperCase() + city.slice(1),
    country:  '--', temp: 24, feels: 23, min: 19, max: 27,
    desc:     'Clear sky', icon: '☀️',
    humidity: 60, wind: 3.5, windDir: 'N',
    pressure: 1013, vis: 15, uv: 4,
    sunrise: '06:15 AM', sunset: '06:45 PM',
  };
  setTimeout(() => renderWeather(d, true), 600 + Math.random() * 300);
}

// ── LIVE API FETCH ──
async function fetchLive(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status === 404 ? 'City not found' : 'API error');

    const j = await res.json();
    const d = {
      name:     j.name,
      country:  j.sys.country,
      temp:     Math.round(j.main.temp),
      feels:    Math.round(j.main.feels_like),
      min:      Math.round(j.main.temp_min),
      max:      Math.round(j.main.temp_max),
      desc:     j.weather[0].description,
      icon:     WEATHER_ICONS[j.weather[0].main] || WEATHER_ICONS.default,
      humidity: j.main.humidity,
      wind:     j.wind.speed.toFixed(1),
      windDir:  getWindDirection(j.wind.deg || 0),
      pressure: j.main.pressure,
      vis:      Math.round((j.visibility || 0) / 1000),
      uv:       '—',
      sunrise:  new Date(j.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sunset:   new Date(j.sys.sunset  * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    renderWeather(d, false);
  } catch (err) {
    showError(err.message === 'City not found' ? 'City not found. Try a different name.' : 'Something went wrong. Check your API key.');
  }
}

// ── WIND DIRECTION ──
function getWindDirection(deg) {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

// ── MAIN SEARCH ──
function search() {
  const city = cityInput.value.trim();
  if (!city) { cityInput.focus(); return; }

  showLoading();

  if (DEMO_MODE) {
    renderDemo(city);
  } else {
    fetchLive(city);
  }
}

// ── GEOLOCATION ──
function getLocation() {
  if (!navigator.geolocation) { alert('Geolocation not supported by your browser.'); return; }

  showLoading();
  navigator.geolocation.getCurrentPosition(
    pos => {
      if (DEMO_MODE) {
        cityInput.value = 'Chennai';
        renderDemo('Chennai');
        return;
      }
      const { latitude: lat, longitude: lon } = pos.coords;
      fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
        .then(r => r.json())
        .then(j => { cityInput.value = j.name; fetchLive(j.name); })
        .catch(() => showError('Could not get weather for your location.'));
    },
    () => showError('Location permission denied.')
  );
}

// ── EVENT LISTENERS ──
searchBtn.addEventListener('click', search);
locateBtn.addEventListener('click', getLocation);

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') search();
});

// Quick city pills
document.querySelectorAll('.city-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    cityInput.value = pill.dataset.city;
    search();
  });
});
