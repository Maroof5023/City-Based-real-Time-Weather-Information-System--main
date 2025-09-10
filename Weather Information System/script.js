const apiKey = '99d666f9f326d2e4aac3621dd8b8ef39'; // Replace with your API key

// Fetch weather
async function getWeather(city) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await res.json();

        if (res.ok) {
            clearError();
            displayWeather(data);
        } else {
            displayError("City not found.");
        }
    } catch (err) {
        console.error(err);
        displayError("Something went wrong.");
    }
}

// Search city
function searchCity() {
    const city = document.getElementById('cityInput').value.trim();
    if (city) getWeather(city);
    else displayError("Please enter a city name.");
}

// Handle Enter key
function handleKeyPress(event) {
    if (event.key === "Enter") searchCity();
}

// Display weather
function displayWeather(data) {
    document.getElementById('cityName').innerText = data.name;
    document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
    document.getElementById('weatherDesc').innerText = data.weather[0].description;
    document.getElementById('humidity').innerText = `${data.main.humidity}%`;
    document.getElementById('visibility').innerText = `${(data.visibility / 1000).toFixed(1)} km`;
}

// Display errors
function displayError(message) { document.getElementById('errorContainer').innerText = message; }
function clearError() { document.getElementById('errorContainer').innerText = ""; }

// Show city suggestions
async function showSuggestions() {
    const input = document.getElementById('cityInput').value.trim();
    const suggestions = document.getElementById('suggestions');
    suggestions.innerHTML = "";

    if (!input) return;

    try {
        const res = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=5&appid=${apiKey}`);
        const data = await res.json();

        data.forEach(city => {
            const div = document.createElement('div');
            div.classList.add('suggestion-item');
            div.innerText = `${city.name}, ${city.country}`;
            div.addEventListener('click', () => {
                document.getElementById('cityInput').value = city.name;
                suggestions.innerHTML = "";
                getWeather(city.name);
            });
            suggestions.appendChild(div);
        });

    } catch (err) { console.error(err); }
}
