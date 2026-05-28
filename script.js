// Replace with your actual OpenWeatherMap API key
const apiKey = '32f9ca068ac0304611fccb1765ff1fbe'; 

const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

// Elements to update
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

async function getWeatherData(city) {
    // 1. Added https://
    // 2. Changed 'forecast' to 'weather'
    // 3. Used the dynamic ${city} variable (wrapped in encodeURIComponent for safety)
    // 4. Appended &units=metric for Celsius
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (response.ok) {
            // Hide error, show results
            errorMessage.classList.add('hidden');
            weatherResult.classList.remove('hidden');

            // Update the UI with the data from the API
            cityName.textContent = data.name;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            description.textContent = data.weather[0].description;
            humidity.textContent = `Humidity: ${data.main.humidity}%`;
        } else {
            // City not found or other API error (e.g., 404)
            weatherResult.classList.add('hidden');
            errorMessage.classList.remove('hidden');
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Something went wrong. Please check your internet connection.");
    }
}