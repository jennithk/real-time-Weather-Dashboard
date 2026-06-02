const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorMessage = document.getElementById('errorMessage');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeatherData(city);
  }
});

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && cityInput.value.trim()) {
    fetchWeatherData(cityInput.value.trim());
  }
});

async function fetchWeatherData(city) {
  hideError();
  weatherDisplay.innerHTML = '<p>Loading...</p>';
  weatherDisplay.classList.remove('hidden');

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoResponse = await fetch(geoUrl);
    
    if (!geoResponse.ok) {
      throw new Error(`Geocoding API failed: ${geoResponse.statusText}`);
    }
    
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found. Please check your spelling.`);
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;
    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error(`Weather API failed: ${weatherResponse.statusText}`);
    }

    const weatherData = await weatherResponse.json();

    renderWeather(name, country, weatherData.current);

  } catch (error) {
    showError(error.message);
  }
}

function renderWeather(city, country, current) {
  weatherDisplay.innerHTML = `
    <h2>${city}, ${country}</h2>
    <div class="metrics">
      <div class="metric-card">
        <h3>Temp</h3>
        <p>${current.temperature_2m}°C</p>
      </div>
      <div class="metric-card">
        <h3>Humidity</h3>
        <p>${current.relative_humidity_2m}%</p>
      </div>
      <div class="metric-card">
        <h3>Wind</h3>
        <p>${current.wind_speed_10m} km/h</p>
      </div>
    </div>
  `;
}

function showError(message) {
  weatherDisplay.classList.add('hidden');
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
}

function hideError() {
  errorMessage.classList.add('hidden');
}