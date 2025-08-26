document.addEventListener("DOMContentLoaded", () => {
    const cityInput = document.getElementById("cityInput");
    const getWeatherButton = document.getElementById("getWeatherBtn");
    const WeatherInfo = document.getElementById("weather-info");
    const cityName = document.getElementById("city-name");
    const temp = document.getElementById("temperature");
    const description = document.getElementById("description");
    const errorMsg = document.getElementById("error-message");

    const API_KEY = "5f56d525d1619d0a2cd2eac4ce55588e";

    getWeatherButton.addEventListener("click", async () => {
        let city = cityInput.value.trim();
        if (!city) return;

        try {
            const weatherData = await getWeatherData(city);
            displayWeatherData(weatherData);
            cityInput.value = "";
        } catch (error) {
            showError();
        }
    });

    async function getWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();
        console.log(data);
        return data;
    }

    function displayWeatherData(data) {
        const { name, main, weather } = data;
        cityName.textContent = name;
        temp.textContent = `Temperature : ${Math.floor(main.temp - 273.15)} C`;
        description.textContent = `Weather : ${weather[0].description}`;

        WeatherInfo.classList.remove("hidden");
        errorMsg.classList.add("hidden");
    }

    function showError() {
        WeatherInfo.classList.add("hidden");
        errorMsg.classList.remove("hidden");
    }
});
