const cities = {
    cairo: { name: "Cairo", latitude: 30.0444, longitude: 31.2357 },
    giza: { name: "Giza", latitude: 29.9870, longitude: 31.2118 },
    luxor: { name: "Luxor", latitude: 25.6872, longitude: 32.6396 },
    aswan: { name: "Aswan", latitude: 24.0889, longitude: 32.8998 },
    alexandria: { name: "Alexandria", latitude: 31.2001, longitude: 29.9187 },
    hurghada: { name: "Hurghada", latitude: 27.2579, longitude: 33.8116 }
};

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const weatherCity = document.getElementById("weatherCity");
const monthButtons = document.querySelectorAll(".month-btn");
const weatherIcon = document.getElementById("weatherIcon");
const weatherTemperature = document.getElementById("weatherTemperature");
const weatherDescription = document.getElementById("weatherDescription");
const weatherCityName = document.getElementById("weatherCityName");
const weatherMonth = document.getElementById("weatherMonth");
const feelsLike = document.getElementById("feelsLike");
const rainfall = document.getElementById("rainfall");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");
const weatherTip = document.getElementById("weatherTip");
const weatherStatus = document.getElementById("weatherStatus");

let selectedMonth = new Date().getMonth();
let selectedCity = "cairo";
let requestNumber = 0;

function getWeatherInfo(code) {
    if (code === 0) return { icon: "☀️", description: "Clear sky" };
    if (code === 1 || code === 2) return { icon: "🌤️", description: "Mainly clear" };
    if (code === 3) return { icon: "☁️", description: "Cloudy" };
    if (code === 45 || code === 48) return { icon: "🌫️", description: "Foggy" };
    if ([51, 53, 55, 56, 57].includes(code)) return { icon: "🌦️", description: "Drizzle" };
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { icon: "🌧️", description: "Rainy" };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { icon: "❄️", description: "Snowy" };
    if ([95, 96, 99].includes(code)) return { icon: "⛈️", description: "Thunderstorms" };
    return { icon: "🌤️", description: "Variable conditions" };
}

function getTravelTip(temperature, rain, wind, uv) {
    if (temperature >= 38) {
        return "Very hot conditions are expected. Plan outdoor sightseeing early or late in the day, wear light clothing, use sun protection, and drink plenty of water.";
    }

    if (temperature >= 32 && uv >= 7) {
        return "Expect hot and sunny conditions. Wear breathable clothing, use sunscreen, and stay hydrated during outdoor visits.";
    }

    if (temperature >= 32) {
        return "Expect hot weather. Plan outdoor activities during cooler hours and take breaks in shaded places.";
    }

    if (rain >= 3) {
        return "Some rainfall may occur, particularly in northern areas. Bring a light waterproof layer and check local conditions.";
    }

    if (temperature <= 10) {
        return "Cooler weather is expected, especially in the evenings. Bring a warm layer for early starts and nighttime outings.";
    }

    if (wind >= 25) {
        return "Windy conditions are possible. Bring a light layer and check local conditions before boat trips or desert activities.";
    }

    if (uv >= 6) {
        return "The sun can be strong. Bring sunscreen, sunglasses, and a hat for outdoor activities.";
    }

    if (temperature >= 20) {
        return "Conditions may be pleasant for sightseeing, walking tours, and exploring historical sites.";
    }

    return "Pack comfortable clothes and a light jacket. Check the local forecast before heading outdoors.";
}

function average(values) {
    const validValues = values.filter(value => Number.isFinite(value));

    if (!validValues.length) {
        return null;
    }

    return validValues.reduce((sum, value) => sum + value, 0) / validValues.length;
}

function mostCommon(values) {
    const validValues = values.filter(value => Number.isFinite(value));

    if (!validValues.length) {
        return 1;
    }

    const counts = {};

    validValues.forEach(value => {
        const rounded = Math.round(value);
        counts[rounded] = (counts[rounded] || 0) + 1;
    });

    return Number(
        Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]
    );
}

function extractWeather(daily) {
    const temperature = average(daily.temperature_2m_mean || []);
    const feels = average(daily.apparent_temperature_mean || []);

    if (temperature === null || feels === null) {
        throw new Error("Weather information is incomplete.");
    }

    return {
        temperature,
        feelsLike: feels,
        rain: average(daily.precipitation_sum || []) ?? 0,
        wind: average(daily.wind_speed_10m_max || []) ?? 0,
        uv: average(daily.uv_index_max || []) ?? 0,
        code: mostCommon(daily.weather_code || [])
    };
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function createURL(baseURL, parameters) {
    const url = new URL(baseURL);

    Object.entries(parameters).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    return url;
}

async function fetchWeather(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to connect to the weather service.");
    }

    return response.json();
}

const dailyVariables = [
    "temperature_2m_mean",
    "apparent_temperature_mean",
    "precipitation_sum",
    "wind_speed_10m_max",
    "uv_index_max",
    "weather_code"
].join(",");

async function getCurrentForecast(city, month) {
    const today = new Date();

    if (month !== today.getMonth()) {
        return null;
    }

    const startDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const lastDayOfMonth = new Date(
        today.getFullYear(),
        today.getMonth() + 1,
        0
    );

    const forecastLimit = new Date(startDate);
    forecastLimit.setDate(forecastLimit.getDate() + 15);

    const endDate = forecastLimit < lastDayOfMonth
        ? forecastLimit
        : lastDayOfMonth;

    const url = createURL("https://api.open-meteo.com/v1/forecast", {
        latitude: city.latitude,
        longitude: city.longitude,
        start_date: formatDate(startDate),
        end_date: formatDate(endDate),
        daily: dailyVariables,
        timezone: "auto"
    });

    const result = await fetchWeather(url);

    if (!result.daily || !result.daily.time || !result.daily.time.length) {
        return null;
    }

    return extractWeather(result.daily);
}

async function getHistoricalWeather(city, month) {
    const currentYear = new Date().getFullYear();

    const years = Array.from(
        { length: 5 },
        (_, index) => currentYear - index - 1
    );

    const monthNumber = String(month + 1).padStart(2, "0");

    const yearlyResults = await Promise.all(
        years.map(async year => {
            const lastDay = new Date(year, month + 1, 0).getDate();

            const startDate = `${year}-${monthNumber}-01`;
            const endDate = `${year}-${monthNumber}-${String(lastDay).padStart(2, "0")}`;

            const url = createURL("https://archive-api.open-meteo.com/v1/archive", {
                latitude: city.latitude,
                longitude: city.longitude,
                start_date: startDate,
                end_date: endDate,
                daily: dailyVariables,
                timezone: "auto"
            });

            const result = await fetchWeather(url);

            if (!result.daily || !result.daily.time || !result.daily.time.length) {
                return null;
            }

            return extractWeather(result.daily);
        })
    );

    const validResults = yearlyResults.filter(Boolean);

    if (!validResults.length) {
        throw new Error("No historical climate information was found.");
    }

    return {
        temperature: average(validResults.map(item => item.temperature)),
        feelsLike: average(validResults.map(item => item.feelsLike)),
        rain: average(validResults.map(item => item.rain)),
        wind: average(validResults.map(item => item.wind)),
        uv: average(validResults.map(item => item.uv)),
        code: mostCommon(validResults.map(item => item.code))
    };
}

function displayWeather(data, city, month, sourceText) {
    const condition = getWeatherInfo(data.code);

    weatherCityName.textContent = city.name;
    weatherMonth.textContent = monthNames[month];
    weatherIcon.textContent = condition.icon;
    weatherTemperature.textContent = `${Math.round(data.temperature)}°C`;
    weatherDescription.textContent = condition.description;
    feelsLike.textContent = `${Math.round(data.feelsLike)}°C`;
    rainfall.textContent = `${data.rain.toFixed(1)} mm`;
    windSpeed.textContent = `${Math.round(data.wind)} km/h`;
    uvIndex.textContent = data.uv.toFixed(1);
    weatherTip.textContent = getTravelTip(
        data.temperature,
        data.rain,
        data.wind,
        data.uv
    );

    weatherStatus.classList.remove("error");
    weatherStatus.textContent = sourceText;
}

function showLoading(city, month) {
    weatherCityName.textContent = city.name;
    weatherMonth.textContent = monthNames[month];
    weatherIcon.textContent = "⏳";
    weatherTemperature.textContent = "--°C";
    weatherDescription.textContent = "Loading...";
    feelsLike.textContent = "--°C";
    rainfall.textContent = "-- mm";
    windSpeed.textContent = "-- km/h";
    uvIndex.textContent = "--";
    weatherTip.textContent = "Preparing your weather information...";
    weatherStatus.classList.remove("error");
    weatherStatus.textContent = "Loading weather information...";
}

function showWeatherError(error) {
    console.error("Weather error:", error);

    weatherIcon.textContent = "🌤️";
    weatherTemperature.textContent = "--°C";
    weatherDescription.textContent = "Weather unavailable";
    feelsLike.textContent = "--°C";
    rainfall.textContent = "-- mm";
    windSpeed.textContent = "-- km/h";
    uvIndex.textContent = "--";

    weatherTip.textContent = "Weather information could not be loaded. Check your internet connection and try again.";
    weatherStatus.classList.add("error");
    weatherStatus.textContent = "Unable to retrieve weather data. Please try again.";
}

async function loadWeather() {
    const currentRequest = ++requestNumber;
    const city = cities[selectedCity];

    showLoading(city, selectedMonth);

    try {
        let data = await getCurrentForecast(city, selectedMonth);

        if (currentRequest !== requestNumber) {
            return;
        }

        if (data) {
            displayWeather(
                data,
                city,
                selectedMonth,
                `Live forecast for available days in ${monthNames[selectedMonth]} ${new Date().getFullYear()}.`
            );

            return;
        }

        data = await getHistoricalWeather(city, selectedMonth);

        if (currentRequest !== requestNumber) {
            return;
        }

        displayWeather(
            data,
            city,
            selectedMonth,
            `Historical climate average for ${monthNames[selectedMonth]} using the previous five completed years.`
        );

    } catch (error) {
        if (currentRequest === requestNumber) {
            showWeatherError(error);
        }
    }
}

function updateActiveMonth() {
    monthButtons.forEach(button => {
        const buttonMonth = Number(button.dataset.month);

        button.classList.toggle("active", buttonMonth === selectedMonth);
        button.setAttribute(
            "aria-pressed",
            buttonMonth === selectedMonth
        );
    });
}

monthButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedMonth = Number(button.dataset.month);
        updateActiveMonth();
        loadWeather();
    });
});

weatherCity.addEventListener("change", () => {
    selectedCity = weatherCity.value;
    loadWeather();
});

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", function () {
        if (this.dataset.fallbackUsed) {
            this.style.visibility = "hidden";
            return;
        }

        this.dataset.fallbackUsed = "true";
        this.src = "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=85";
    });
});

weatherCity.value = selectedCity;
updateActiveMonth();
loadWeather();