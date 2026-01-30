import { weatherBackgrounds } from "./weatherImages.js";

const weatherApi = {
    key: "bab281d79e5f1e9755a68d754cc313e7",
    baseUrl: "https://api.openweathermap.org/data/2.5/weather"
};

const searchInputBox = document.getElementById('input-box');
const weatherOutput = document.getElementById('weather-output');

searchInputBox.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        if (searchInputBox.value.trim() === "") {
            alert('Bitte Stadt eingeben');
        } else {
            getWeatherReport(searchInputBox.value.trim());
        }
    }
});

function getWeatherReport(city) {
    fetch(`${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric&lang=de`)
        .then(response => {
            if (!response.ok) throw new Error('Stadt nicht gefunden');
            return response.json();
        })
        .then(showWeatherReport)
        .catch(error => {
            console.error('Fehler:', error);
            document.body.style.backgroundImage = weatherBackgrounds.default;
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center";
            document.body.style.backgroundRepeat = "no-repeat";

            weatherOutput.innerHTML = `<p>Stadt nicht gefunden.</p>`;
            weatherOutput.style.display = 'block';
        });
}

function showWeatherReport(weather) {
    weatherOutput.innerHTML = `
        <h2>Wetter in ${weather.name}, ${weather.sys.country}</h2>
        <p>Temperatur: ${weather.main.temp}&deg;C</p>
        <p>Min/Max: ${weather.main.temp_min}&deg;C / ${weather.main.temp_max}&deg;C</p>
        <p>Luftfeuchtigkeit: ${weather.main.humidity}%</p>
        <p>Windgeschwindigkeit: ${weather.wind.speed} km/h</p>
        <p>Beschreibung: ${weather.weather[0].main}</p>
        <p>Ortzeit: ${new Date(Date.now() + weather.timezone * 1000).toLocaleTimeString()}</p>
    `;
    weatherOutput.style.display = 'block';

    let weatherType = weather.weather[0].main.toLowerCase();
    let backgroundImage = weatherBackgrounds[weatherType] || weatherBackgrounds.default;

    document.body.style.backgroundImage = backgroundImage;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
}
