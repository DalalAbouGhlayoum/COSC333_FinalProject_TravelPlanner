
const cities = {
    athens: {
        name: "Athens, Greece",
        latitude: 37.9838,
        longitude: 23.7275
    },

    santorini: {
        name: "Santorini, Greece",
        latitude: 36.3932,
        longitude: 25.4615
    },

    mykonos: {
        name: "Mykonos, Greece",
        latitude: 37.4467,
        longitude: 25.3289
    },

    crete: {
        name: "Heraklion, Crete",
        latitude: 35.3387,
        longitude: 25.1442
    },

    thessaloniki: {
        name: "Thessaloniki, Greece",
        latitude: 40.6401,
        longitude: 22.9444
    }
};

const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

const citySelect = document.getElementById("weatherCity");
const monthButtons = document.querySelectorAll(".month-btn");

const weatherCityName = document.getElementById("weatherCityName");
const weatherMonth = document.getElementById("weatherMonth");
const weatherIcon = document.getElementById("weatherIcon");
const weatherTemperature = document.getElementById("weatherTemperature");
const weatherDescription = document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const rainfall = document.getElementById("rainfall");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");

const weatherTip = document.getElementById("weatherTip");
const weatherStatus = document.getElementById("weatherStatus");

const weatherCache = {};

function getWeatherCondition(code) {

    if (code === 0) {
        return { icon: "☀️", description: "Clear Sky" };
    }

    if ([1, 2].includes(code)) {
        return { icon: "🌤️", description: "Mostly Clear" };
    }

    if (code === 3) {
        return { icon: "☁️", description: "Cloudy" };
    }

    if ([45, 48].includes(code)) {
        return { icon: "🌫️", description: "Foggy" };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return { icon: "🌦️", description: "Drizzle" };
    }

    if ([61, 63, 65, 66, 67].includes(code)) {
        return { icon: "🌧️", description: "Rainy" };
    }

    if ([71, 73, 75, 77].includes(code)) {
        return { icon: "❄️", description: "Snowy" };
    }

    if ([80, 81, 82].includes(code)) {
        return { icon: "🌧️", description: "Rain Showers" };
    }

    if ([85, 86].includes(code)) {
        return { icon: "🌨️", description: "Snow Showers" };
    }

    if ([95, 96, 99].includes(code)) {
        return { icon: "⛈️", description: "Thunderstorm" };
    }

    return { icon: "🌤️", description: "Variable Weather" };
}

function getTravelTip(month, temperature, rain) {

    if (rain >= 5) {
        return "Rain may affect outdoor plans. Bring a light waterproof jacket and enjoy Greece's museums, cafés and indoor attractions.";
    }

    if (temperature >= 30) {
        return "It's a hot Greek season! Stay hydrated, wear sunscreen and plan sightseeing during the cooler morning or evening hours.";
    }

    if (temperature >= 23) {
        return "Perfect weather for island hopping, beach days, boat trips and exploring Greece's beautiful coastal towns.";
    }

    if (temperature >= 16) {
        return "Enjoy comfortable sightseeing weather. Explore historic landmarks, traditional villages and scenic walking routes.";
    }

    if (temperature >= 10) {
        return "Pack a light jacket and enjoy quieter streets, cultural attractions and beautiful winter scenery.";
    }

    return "Bring warm layers and comfortable shoes. Enjoy museums, historical landmarks and cozy Greek cafés.";
}

function calculateAverage(values) {

    const validValues = values.filter(value =>
        value !== null &&
        value !== undefined &&
        Number.isFinite(value)
    );

    if (validValues.length === 0) {
        return null;
    }

    return validValues.reduce(
        (total, value) => total + value, 0
    ) / validValues.length;
}

async function getCurrentForecast(city) {

    const today = new Date();
    const endDate = new Date(today);

    endDate.setDate(today.getDate() + 15);

    const formatDate = date => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const url = new URL(
        "https://api.open-meteo.com/v1/forecast"
    );

    url.search = new URLSearchParams({
        latitude: city.latitude,
        longitude: city.longitude,
        daily: [
            "temperature_2m_max",
            "temperature_2m_min",
            "apparent_temperature_max",
            "apparent_temperature_min",
            "precipitation_sum",
            "wind_speed_10m_max",
            "uv_index_max",
            "weather_code"
        ].join(","),
        start_date: formatDate(today),
        end_date: formatDate(endDate),
        timezone: "auto"
    });

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve the forecast.");
    }

    const data = await response.json();

    return data.daily;
}

async function getHistoricalWeather(city, month) {

    const years = [2021, 2022, 2023, 2024, 2025];

    const requests = years.map(async year => {

        const startDate =
            `${year}-${String(month + 1).padStart(2, "0")}-01`;

        const lastDay = new Date(year, month + 1, 0).getDate();

        const endDate =
            `${year}-${String(month + 1).padStart(2, "0")}-${lastDay}`;

        const url = new URL(
            "https://archive-api.open-meteo.com/v1/archive"
        );

        url.search = new URLSearchParams({
            latitude: city.latitude,
            longitude: city.longitude,
            start_date: startDate,
            end_date: endDate,
            daily: [
                "temperature_2m_max",
                "temperature_2m_min",
                "apparent_temperature_max",
                "apparent_temperature_min",
                "precipitation_sum",
                "wind_speed_10m_max",
                "uv_index_max",
                "weather_code"
            ].join(","),
            timezone: "auto"
        });

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to retrieve historical weather.");
        }

        return await response.json();
    });

    const results = await Promise.all(requests);

    const dailyData = {
        temperature: [],
        feels: [],
        rain: [],
        wind: [],
        uv: [],
        codes: []
    };

    results.forEach(result => {

        const daily = result.daily;

        daily.time.forEach((date, index) => {

            dailyData.temperature.push(
                (
                    daily.temperature_2m_max[index] +
                    daily.temperature_2m_min[index]
                ) / 2
            );

            dailyData.feels.push(
                (
                    daily.apparent_temperature_max[index] +
                    daily.apparent_temperature_min[index]
                ) / 2
            );

            dailyData.rain.push(
                daily.precipitation_sum[index]
            );

            dailyData.wind.push(
                daily.wind_speed_10m_max[index]
            );

            dailyData.uv.push(
                daily.uv_index_max[index]
            );

            dailyData.codes.push(
                daily.weather_code[index]
            );

        });

    });

    return {
        temperature: calculateAverage(dailyData.temperature),
        feels: calculateAverage(dailyData.feels),
        rain: calculateAverage(dailyData.rain),
        wind: calculateAverage(dailyData.wind),
        uv: calculateAverage(dailyData.uv),
        code: Math.round(calculateAverage(dailyData.codes)),
        source: "historical"
    };
}

function processForecast(daily, month) {

    const selectedDays = daily.time
        .map((date, index) => ({
            date,
            index
        }))
        .filter(item => {
            return new Date(item.date + "T12:00:00").getMonth() === month;
        });

    if (selectedDays.length === 0) {
        throw new Error("No forecast data available for this month.");
    }

    const getValues = key => {
        return selectedDays.map(item =>
            daily[key][item.index]
        );
    };

    const averageCode = calculateAverage(
        getValues("weather_code")
    );

    return {
        temperature: calculateAverage(
            selectedDays.map(item => (
                (
                    daily.temperature_2m_max[item.index] +
                    daily.temperature_2m_min[item.index]
                ) / 2
            ))
        ),

        feels: calculateAverage(
            selectedDays.map(item => (
                (
                    daily.apparent_temperature_max[item.index] +
                    daily.apparent_temperature_min[item.index]
                ) / 2
            ))
        ),

        rain: calculateAverage(getValues("precipitation_sum")),
        wind: calculateAverage(getValues("wind_speed_10m_max")),
        uv: calculateAverage(getValues("uv_index_max")),
        code: Math.round(averageCode),
        source: "forecast"
    };
}

function displayWeather(data, city, month) {

    const condition = getWeatherCondition(data.code);

    weatherCityName.textContent = city.name;
    weatherMonth.textContent = monthNames[month];

    weatherIcon.textContent = condition.icon;

    weatherTemperature.textContent =
        data.temperature === null
            ? "--°C"
            : `${Math.round(data.temperature)}°C`;

    weatherDescription.textContent = condition.description;

    feelsLike.textContent =
        data.feels === null
            ? "--°C"
            : `${Math.round(data.feels)}°C`;

    rainfall.textContent =
        data.rain === null
            ? "-- mm"
            : `${data.rain.toFixed(1)} mm`;

    windSpeed.textContent =
        data.wind === null
            ? "-- km/h"
            : `${data.wind.toFixed(1)} km/h`;

    uvIndex.textContent =
        data.uv === null
            ? "--"
            : data.uv.toFixed(1);

    weatherTip.textContent = getTravelTip(
        month,
        data.temperature,
        data.rain
    );

    weatherStatus.textContent =
        data.source === "forecast"
            ? "Based on the available current forecast days. Values are averages of the available forecast days, not the entire month."
            : "Based on historical daily climate averages from 2021–2025. These are climate estimates, not a live forecast.";
}

async function loadWeather() {

    const city = cities[citySelect.value];

    const activeButton = document.querySelector(
        ".month-btn.active"
    );

    if (!activeButton) {
        return;
    }

    const month = Number(activeButton.dataset.month);

    const cacheKey = `${citySelect.value}-${month}`;

    weatherCityName.textContent = city.name;
    weatherMonth.textContent = monthNames[month];

    weatherTemperature.textContent = "--°C";
    weatherIcon.textContent = "⏳";
    weatherDescription.textContent = "Loading weather...";

    weatherStatus.textContent = "Getting weather information...";

    feelsLike.textContent = "--°C";
    rainfall.textContent = "-- mm";
    windSpeed.textContent = "-- km/h";
    uvIndex.textContent = "--";

    try {

        if (!weatherCache[cacheKey]) {

            const now = new Date();

            if (month === now.getMonth()) {

                const forecast = await getCurrentForecast(city);

                weatherCache[cacheKey] = processForecast(
                    forecast,
                    month
                );

            } else {

                weatherCache[cacheKey] =
                    await getHistoricalWeather(city, month);

            }

        }

        displayWeather(
            weatherCache[cacheKey],
            city,
            month
        );

    } catch (error) {

        console.error("Weather error:", error);

        weatherIcon.textContent = "🌤️";
        weatherDescription.textContent = "Weather unavailable";

        weatherTemperature.textContent = "--°C";

        weatherTip.textContent =
            "Please check your internet connection and try again.";

        weatherStatus.textContent =
            "Weather information could not be loaded. Please try again later.";

    }
}

citySelect.addEventListener("change", loadWeather);

monthButtons.forEach(button => {

    button.addEventListener("click", () => {

        monthButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        loadWeather();

    });

});

const currentMonth = new Date().getMonth();

monthButtons.forEach(button => {

    button.classList.toggle(
        "active",
        Number(button.dataset.month) === currentMonth
    );

});

loadWeather();
