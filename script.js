document.addEventListener('DOMContentLoaded', () => {

  const apiKey = 'a1f29219eba3d59aed59354fa3bbc7ae'.trim(); 
  const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  const cityInput = document.getElementById('city-input');
  const searchBtn = document.getElementById('search-btn');
  const weatherIcon = document.getElementById('weather-icon');
  const cityEl = document.getElementById('city');
  const tempEl = document.getElementById('temp');
  const humidityEl = document.getElementById('humidity');
  const windEl = document.getElementById('wind');

  async function checkWeather(city) {
    if (!city) return;
    try {

      searchBtn.disabled = true;
      cityEl.innerText = 'Loading...';
      tempEl.innerText = '--°C';
      humidityEl.innerText = '--%';
      windEl.innerText = '-- km/h';


      const params = new URLSearchParams({
        q: city,
        units: 'metric',
        appid: apiKey
      });

      const res = await fetch(`${apiUrl}?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {

        throw new Error(data.message || `HTTP ${res.status}`);
      }


      cityEl.innerText = data.name + (data.sys && data.sys.country ? `, ${data.sys.country}` : '');
      tempEl.innerText = `${Math.round(data.main.temp)}°C`;
      humidityEl.innerText = `${data.main.humidity}%`;

      const windKmh = data.wind && data.wind.speed ? (data.wind.speed * 3.6).toFixed(1) : '0.0';
      windEl.innerText = `${windKmh} km/h`;

      const main = (data.weather && data.weather[0] && data.weather[0].main)
        ? data.weather[0].main.toLowerCase()
        : '';

      switch (main) {
        case 'clouds':
          weatherIcon.src = 'images/clouds.png'; break;
        case 'clear':
          weatherIcon.src = 'images/clear.png'; break;
        case 'rain':
          weatherIcon.src = 'images/rain.png'; break;
        case 'drizzle':
          weatherIcon.src = 'images/drizzle.png'; break;
        case 'mist':
        case 'fog':
          weatherIcon.src = 'images/mist.png'; break;
        case 'snow':
          weatherIcon.src = 'images/snow.png'; break;
        default:
          weatherIcon.src = 'images/rain.png'; break;
      }

    } catch (err) {
      console.error('Weather error:', err);
      alert(err.message || 'Could not fetch weather — try again.');

      cityEl.innerText = 'City';
      tempEl.innerText = '--°C';
      humidityEl.innerText = '--%';
      windEl.innerText = '-- km/h';
      weatherIcon.src = 'images/rain.png';
    } finally {
      searchBtn.disabled = false;
    }
  }

  searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) checkWeather(city);
  });

  cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const city = cityInput.value.trim();
      if (city) checkWeather(city);
    }
  });

  checkWeather('bangalore');
});
