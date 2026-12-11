
const cities = {
    paris: {
        name: "Paris, France",
        latitude: 48.8566,
        longitude: 2.3522
    },
    nice: {
        name: "Nice, France",
        latitude: 43.7102,
        longitude: 7.2620
    },
    lyon: {
        name: "Lyon, France",
        latitude: 45.7640,
        longitude: 4.8357
    },
    marseille: {
        name: "Marseille, France",
        latitude: 43.2965,
        longitude: 5.3698
    },
    bordeaux: {
        name: "Bordeaux, France",
        latitude: 44.8378,
        longitude: -0.5792
    },
    chamonix: {
        name: "Chamonix, France",
        latitude: 45.9237,
        longitude: 6.8694
    }
};

const weatherCity = document.getElementById("weatherCity");
const monthButtons = document.querySelectorAll(".month-btn");

const weatherCityName = document.getElementById("weatherCityName");
const weatherIcon = document.getElementById("weatherIcon");
const weatherTemperature = document.getElementById("weatherTemperature");
const weatherDescription = document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const rainfall = document.getElementById("rainfall");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");

const weatherTip = document.getElementById("weatherTip");
const weatherStatus = document.getElementById("weatherStatus");

let selectedMonth = 0;

const weatherCache = {};

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function getWeatherInfo(temp, rain) {
    if (rain >= 4) {
        return {
            icon: "🌧️",
            description: "Rainy conditions",
            tip: "Pack an umbrella and a waterproof jacket. Indoor museums and cafés are great options."
        };
    }

    if (temp <= 5) {
        return {
            icon: "❄️",
            description: "Cold winter weather",
            tip: "Bring warm layers, a coat, and comfortable shoes for exploring."
        };
    }

    if (temp <= 12) {
        return {
            icon: "🌥️",
            description: "Cool and partly cloudy",
            tip: "A warm jacket and layers will help you enjoy outdoor sightseeing."
        };
    }

    if (temp <= 20) {
        return {
            icon: "🌤️",
            description: "Mild and pleasant",
            tip: "Perfect for walking tours, outdoor cafés, and exploring French towns."
        };
    }

    if (temp <= 27) {
        return {
            icon: "☀️",
            description: "Warm and sunny",
            tip: "Enjoy outdoor activities, but remember sunscreen, sunglasses, and water."
        };
    }

    return {
        icon: "🌞",
        description: "Hot summer weather",
        tip: "Stay hydrated, wear light clothing, and plan outdoor visits during cooler hours."
    };
}

function getAverage(values) {
    const validValues = values.filter(value =>
        value !== null &&
        value !== undefined &&
        Number.isFinite(value)
    );

    if (validValues.length === 0) {
        return null;
    }

    return validValues.reduce((sum, value) => sum + value, 0) / validValues.length;
}

async function fetchCityWeather(cityKey) {
    if (weatherCache[cityKey]) {
        return weatherCache[cityKey];
    }

    const city = cities[cityKey];

    const url = new URL("https://archive-api.open-meteo.com/v1/archive");

    url.search = new URLSearchParams({
        latitude: city.latitude,
        longitude: city.longitude,
        start_date: "2021-01-01",
        end_date: "2025-12-31",
        daily: [
            "temperature_2m_max",
            "temperature_2m_min",
            "apparent_temperature_max",
            "apparent_temperature_min",
            "precipitation_sum",
            "wind_speed_10m_max"
        ].join(","),
        timezone: "auto"
    });

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather information is unavailable.");
    }

    const data = await response.json();

    if (!data.daily || !data.daily.time) {
        throw new Error("No weather data was returned.");
    }

    weatherCache[cityKey] = data.daily;

    return data.daily;
}

function calculateMonthlyWeather(daily, month) {
    const records = daily.time.map((date, index) => {
        const dateParts = date.split("-");

        return {
            year: Number(dateParts[0]),
            month: Number(dateParts[1]) - 1,
            max: daily.temperature_2m_max[index],
            min: daily.temperature_2m_min[index],
            feelsMax: daily.apparent_temperature_max[index],
            feelsMin: daily.apparent_temperature_min[index],
            rain: daily.precipitation_sum[index],
            wind: daily.wind_speed_10m_max[index]
        };
    }).filter(record => record.month === month);

    if (records.length === 0) {
        throw new Error("No data is available for this month.");
    }

    const yearlyRainfall = [];

    for (let year = 2021; year <= 2025; year++) {
        const yearRecords = records.filter(record => record.year === year);

        if (yearRecords.length > 0) {
            yearlyRainfall.push(
                yearRecords.reduce((sum, record) => sum + (record.rain || 0), 0)
            );
        }
    }

    const temperatures = records.map(record =>
        record.max !== null && record.min !== null
            ? (record.max + record.min) / 2
            : null
    );

    const feelsTemperatures = records.map(record =>
        record.feelsMax !== null && record.feelsMin !== null
            ? (record.feelsMax + record.feelsMin) / 2
            : null
    );

    return {
        temperature: getAverage(temperatures),
        feels: getAverage(feelsTemperatures),
        rain: getAverage(yearlyRainfall),
        wind: getAverage(records.map(record => record.wind))
    };
}

function displayWeather(weather, cityKey) {
    const city = cities[cityKey];

    const info = getWeatherInfo(
        weather.temperature,
        weather.rain / 30
    );

    weatherCityName.textContent = city.name;
    weatherIcon.textContent = info.icon;
    weatherTemperature.textContent = `${Math.round(weather.temperature)}°C`;
    weatherDescription.textContent = info.description;
    feelsLike.textContent = `${Math.round(weather.feels)}°C`;
    rainfall.textContent = `${weather.rain.toFixed(1)} mm`;
    windSpeed.textContent = `${Math.round(weather.wind)} km/h`;
    uvIndex.textContent = "N/A";
    weatherTip.textContent = info.tip;

    weatherStatus.textContent =
        `Showing typical weather for ${months[selectedMonth]} based on 2021–2025 historical data.`;
}

async function updateWeather() {
    const cityKey = weatherCity.value;

    weatherStatus.textContent = "Loading weather information...";
    weatherCityName.textContent = cities[cityKey].name;
    weatherDescription.textContent = "Please wait...";
    weatherTemperature.textContent = "--°C";
    weatherIcon.textContent = "⏳";
    feelsLike.textContent = "--°C";
    rainfall.textContent = "-- mm";
    windSpeed.textContent = "-- km/h";
    uvIndex.textContent = "--";
    weatherTip.textContent = "";

    try {
        const dailyData = await fetchCityWeather(cityKey);

        const monthlyWeather = calculateMonthlyWeather(
            dailyData,
            selectedMonth
        );

        if (
            monthlyWeather.temperature === null ||
            monthlyWeather.feels === null ||
            monthlyWeather.rain === null ||
            monthlyWeather.wind === null
        ) {
            throw new Error("Some weather values are unavailable.");
        }

        displayWeather(monthlyWeather, cityKey);
    } catch (error) {
        weatherCityName.textContent = cities[cityKey].name;
        weatherIcon.textContent = "🌥️";
        weatherTemperature.textContent = "--°C";
        weatherDescription.textContent = "Weather unavailable";
        feelsLike.textContent = "--°C";
        rainfall.textContent = "-- mm";
        windSpeed.textContent = "-- km/h";
        uvIndex.textContent = "--";

        weatherTip.textContent =
            "Please check your internet connection and try again.";

        weatherStatus.textContent =
            "Unable to load weather information. Please try again.";

        console.error("Weather error:", error);
    }
}

weatherCity.addEventListener("change", updateWeather);

monthButtons.forEach(button => {
    button.addEventListener("click", () => {
        monthButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedMonth = Number(button.dataset.month);

        updateWeather();
    });
});

updateWeather();
