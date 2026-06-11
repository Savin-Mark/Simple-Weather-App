const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');

searchBtn.addEventListener('click', () => {
    const cityName = cityInput.value.trim();
    if (cityName === '') {
        weatherInfo.textContent = 'Пожалуйста, введите название города';
        return;
    }
    getWeather(cityName);
});

async function getWeather(city) {
    weatherInfo.textContent = 'Связь с локальным бэкендом...';

    try {
        const url = `http://localhost:3000/?city=${encodeURIComponent(city)}`;
        const response = await fetch(url);
        
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Произошла ошибка сервера');
        }

        displayWeather(data);

    } catch (error) {
        weatherInfo.innerHTML = `<span style="color: red;">Ошибка: ${error.message}</span>`;
    }
}

function displayWeather(data) {
    weatherInfo.innerHTML = `
        <p>📍 Город: <strong>${data.name}</strong></p>
        <p>🌡️ Температура: <strong>${data.temp}°C</strong></p>
        <p>☁️ На улице: <strong>${data.description}</strong></p>
    `;
}
