/**
 * api.ts
 * Weather API integration using OpenWeatherMap.
 * Uses Fetch API with async/await.
 */
// Replace with your own free key from https://openweathermap.org/api
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
/** Fetch weather data for a given city */
export async function fetchWeather(city) {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) {
        if (response.status === 404)
            throw new Error(`City "${city}" not found.`);
        if (response.status === 401)
            throw new Error('Invalid API key. Please update your OpenWeather API key in api.ts.');
        throw new Error(`Weather fetch failed: ${response.statusText}`);
    }
    const data = await response.json();
    return {
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
    };
}
/** Map weather condition to an emoji */
function weatherEmoji(condition) {
    const map = {
        Clear: '☀️',
        Clouds: '☁️',
        Rain: '🌧️',
        Drizzle: '🌦️',
        Thunderstorm: '⛈️',
        Snow: '❄️',
        Mist: '🌫️',
        Fog: '🌫️',
        Haze: '🌫️',
        Smoke: '🌫️',
        Dust: '🌪️',
        Tornado: '🌪️',
    };
    return map[condition] ?? '🌡️';
}
/** Render weather data into the given container */
export function renderWeather(container, data) {
    const emoji = weatherEmoji(data.condition);
    container.innerHTML = `
    <div class="weather-card">
      <div class="weather-location">
        <h2>📍 ${data.city}, ${data.country}</h2>
        <p class="weather-date">${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      <div class="weather-main">
        <img src="${data.icon}" alt="${data.condition}" class="weather-icon-img" />
        <div class="weather-temp">${data.temperature}°C</div>
        <div class="weather-condition">${emoji} ${data.condition}</div>
        <div class="weather-desc">${data.description.charAt(0).toUpperCase() + data.description.slice(1)}</div>
      </div>
      <div class="weather-stats">
        <div class="weather-stat">
          <span class="stat-icon">🌡️</span>
          <span class="stat-val">${data.feelsLike}°C</span>
          <span class="stat-label">Feels Like</span>
        </div>
        <div class="weather-stat">
          <span class="stat-icon">💧</span>
          <span class="stat-val">${data.humidity}%</span>
          <span class="stat-label">Humidity</span>
        </div>
        <div class="weather-stat">
          <span class="stat-icon">💨</span>
          <span class="stat-val">${data.windSpeed} m/s</span>
          <span class="stat-label">Wind Speed</span>
        </div>
      </div>
    </div>
  `;
}
/** Render an error state into the container */
export function renderWeatherError(container, message) {
    container.innerHTML = `
    <div class="weather-error">
      <div class="weather-error-icon">🌩️</div>
      <h3>Couldn't load weather</h3>
      <p>${message}</p>
    </div>
  `;
}
/** Main entry: fetch and render weather for a city */
export async function loadWeather(container, city) {
    container.innerHTML = `<div class="weather-loading"><div class="spinner"></div><p>Fetching weather for ${city}…</p></div>`;
    try {
        const data = await fetchWeather(city);
        renderWeather(container, data);
    }
    catch (err) {
        renderWeatherError(container, err.message);
    }
}
//# sourceMappingURL=api.js.map