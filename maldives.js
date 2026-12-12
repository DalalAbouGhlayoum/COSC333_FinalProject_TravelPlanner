const islands = {
    male: {
        name: "Malé",
        latitude: 4.1755,
        longitude: 73.5093
    },
    maafushi: {
        name: "Maafushi",
        latitude: 3.9420,
        longitude: 73.4900
    },
    dhigurah: {
        name: "Dhigurah",
        latitude: 3.5280,
        longitude: 72.9270
    },
    dharavandhoo: {
        name: "Dharavandhoo",
        latitude: 5.1560,
        longitude: 73.1300
    }
};

const islandSelect = document.getElementById("islandSelect");
const weatherLocation = document.getElementById("weatherLocation");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const weatherStatus = document.getElementById("weatherStatus");

function getWeatherDetails(code) {
    if (code === 0) {
        return { description: "Clear Sky", icon: "☀️" };
    }

    if (code === 1 || code === 2) {
        return { description: "Mostly Clear", icon: "🌤️" };
    }

    if (code === 3) {
        return { description: "Cloudy", icon: "☁️" };
    }

    if (code >= 45 && code <= 48) {
        return { description: "Foggy", icon: "🌫️" };
    }

    if (code >= 51 && code <= 57) {
        return { description: "Light Drizzle", icon: "🌦️" };
    }

    if (code >= 61 && code <= 67) {
        return { description: "Rainy", icon: "🌧️" };
    }

    if (code >= 71 && code <= 77) {
        return { description: "Snow", icon: "❄️" };
    }

    if (code >= 80 && code <= 82) {
        return { description: "Rain Showers", icon: "🌧️" };
    }

    if (code >= 85 && code <= 86) {
        return { description: "Snow Showers", icon: "🌨️" };
    }

    if (code >= 95) {
        return { description: "Thunderstorm", icon: "⛈️" };
    }

    return { description: "Weather Information", icon: "🌤️" };
}

async function getWeather() {
    const selectedIsland = islands[islandSelect.value];

    if (!selectedIsland) return;

    weatherLocation.textContent = selectedIsland.name + ", Maldives";
    temperature.textContent = "--°";
    humidity.textContent = "--%";
    windSpeed.textContent = "-- km/h";
    feelsLike.textContent = "--°C";
    weatherIcon.textContent = "⏳";
    weatherCondition.textContent = "Loading weather...";
    weatherStatus.textContent = "Connecting to weather service...";

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedIsland.latitude}&longitude=${selectedIsland.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather service unavailable.");
        }

        const data = await response.json();

        if (!data.current) {
            throw new Error("Weather information is unavailable.");
        }

        const current = data.current;
        const weather = getWeatherDetails(current.weather_code);

        temperature.textContent = Math.round(current.temperature_2m) + "°";
        humidity.textContent = current.relative_humidity_2m + "%";
        windSpeed.textContent = Math.round(current.wind_speed_10m) + " km/h";
        feelsLike.textContent = Math.round(current.apparent_temperature) + "°C";
        weatherIcon.textContent = weather.icon;
        weatherCondition.textContent = weather.description;

        weatherStatus.textContent = "Live weather successfully updated.";

    } catch (error) {
        weatherIcon.textContent = "🌤️";
        weatherCondition.textContent = "Weather unavailable";
        weatherStatus.textContent = "Unable to load weather data. Check your internet connection and try again.";

        console.error("Weather error:", error);
    }
}

islandSelect.addEventListener("change", getWeather);

const monthlyWeather = [
    {
        month: "January",
        season: "DRY SEASON",
        temperature: "25–30°C",
        condition: "Excellent",
        description: "January is generally sunny and warm, with lower rainfall and calmer seas. It is an excellent month for snorkeling, diving and relaxing on the beaches."
    },
    {
        month: "February",
        season: "DRY SEASON",
        temperature: "25–30°C",
        condition: "Excellent",
        description: "February is typically one of the sunniest months. Expect warm temperatures, clearer skies and great conditions for water activities."
    },
    {
        month: "March",
        season: "DRY SEASON",
        temperature: "26–31°C",
        condition: "Excellent",
        description: "March offers plenty of sunshine and warm ocean temperatures. It is a wonderful time for diving, beach visits and island hopping."
    },
    {
        month: "April",
        season: "SEASONAL TRANSITION",
        temperature: "26–31°C",
        condition: "Very Good",
        description: "April is usually hot and sunny, although occasional showers may begin as the seasons change. The sea generally remains warm."
    },
    {
        month: "May",
        season: "WET SEASON",
        temperature: "26–31°C",
        condition: "Good",
        description: "May marks the beginning of the southwest monsoon. Expect more rainfall, occasional stronger winds and changing sea conditions."
    },
    {
        month: "June",
        season: "WET SEASON",
        temperature: "26–30°C",
        condition: "Variable",
        description: "June is generally warm and humid, with more frequent showers. It can still be a good time to enjoy island resorts between rainy periods."
    },
    {
        month: "July",
        season: "WET SEASON",
        temperature: "25–30°C",
        condition: "Variable",
        description: "July brings tropical showers and breezier conditions. There are still sunny periods for exploring the islands and enjoying the ocean."
    },
    {
        month: "August",
        season: "WET SEASON",
        temperature: "25–30°C",
        condition: "Variable",
        description: "August is typically warm and humid with occasional heavy rain. It can offer quieter travel experiences and lush tropical scenery."
    },
    {
        month: "September",
        season: "WET SEASON",
        temperature: "25–30°C",
        condition: "Variable",
        description: "September is usually one of the wetter months. Rain showers can be frequent, although warm temperatures continue throughout the month."
    },
    {
        month: "October",
        season: "SEASONAL TRANSITION",
        temperature: "25–30°C",
        condition: "Good",
        description: "October is a transitional month, with rainfall gradually changing as the seasons shift. Expect warm weather and some unpredictable showers."
    },
    {
        month: "November",
        season: "SEASONAL TRANSITION",
        temperature: "25–30°C",
        condition: "Very Good",
        description: "November generally sees rainfall beginning to decrease. The weather becomes more settled, making it a lovely time to explore the islands."
    },
    {
        month: "December",
        season: "DRY SEASON",
        temperature: "25–30°C",
        condition: "Excellent",
        description: "December usually brings more sunshine and improving sea conditions. It is a popular month for tropical holidays and ocean adventures."
    }
];

const monthButtons = document.querySelectorAll(".month-btn");
const monthInformation = document.getElementById("monthInformation");
const monthTitle = document.getElementById("monthTitle");
const monthDescription = document.getElementById("monthDescription");

function showMonthWeather(monthIndex) {
    const month = monthlyWeather[monthIndex];

    if (!month) return;

    monthTitle.textContent = month.month + " in the Maldives";
    monthDescription.textContent = month.description;

    monthInformation.textContent =
        month.season + " | Temperature: " + month.temperature +
        " | Travel conditions: " + month.condition;

    monthButtons.forEach(button => {
        const isSelected = Number(button.dataset.month) === monthIndex;

        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
}

monthButtons.forEach(button => {
    button.addEventListener("click", () => {
        showMonthWeather(Number(button.dataset.month));
    });
});

getWeather();
showMonthWeather(0);
