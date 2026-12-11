const cities = {
    istanbul: {
        name: "Istanbul",
        latitude: 41.0082,
        longitude: 28.9784
    },

    cappadocia: {
        name: "Cappadocia",
        latitude: 38.6431,
        longitude: 34.8289
    },

    antalya: {
        name: "Antalya",
        latitude: 36.8969,
        longitude: 30.7133
    },

    ankara: {
        name: "Ankara",
        latitude: 39.9334,
        longitude: 32.8597
    },

    izmir: {
        name: "Izmir",
        latitude: 38.4237,
        longitude: 27.1428
    },

    trabzon: {
        name: "Trabzon",
        latitude: 41.0027,
        longitude: 39.7168
    }
};


const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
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
let selectedCity = "istanbul";

let requestNumber = 0;


function getWeatherInfo(code) {

    if (code === 0) {
        return {
            icon: "☀️",
            description: "Clear sky"
        };
    }

    if (code === 1 || code === 2) {
        return {
            icon: "🌤️",
            description: "Mainly clear"
        };
    }

    if (code === 3) {
        return {
            icon: "☁️",
            description: "Cloudy"
        };
    }

    if (code === 45 || code === 48) {
        return {
            icon: "🌫️",
            description: "Foggy"
        };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return {
            icon: "🌦️",
            description: "Drizzle"
        };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return {
            icon: "🌧️",
            description: "Rainy"
        };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            icon: "❄️",
            description: "Snowy"
        };
    }

    if ([95, 96, 99].includes(code)) {
        return {
            icon: "⛈️",
            description: "Thunderstorms"
        };
    }

    return {
        icon: "🌤️",
        description: "Variable conditions"
    };
}


function getTravelTip(temperature, rain, wind, uv) {

    if (rain >= 5) {
        return "Rain is expected during this period. Bring an umbrella and waterproof clothing, especially for outdoor attractions.";
    }

    if (temperature <= 5) {
        return "Cold weather is expected. Pack a warm coat, layers, and comfortable shoes.";
    }

    if (temperature <= 12) {
        return "The weather may feel cool. Bring a jacket and dress in layers while exploring.";
    }

    if (temperature >= 30 && uv >= 7) {
        return "Expect hot and sunny conditions. Wear light clothing, use sunscreen, and drink plenty of water.";
    }

    if (temperature >= 30) {
        return "Expect warm weather. Choose breathable clothing, stay hydrated, and plan outdoor activities during cooler hours.";
    }

    if (wind >= 25) {
        return "Windy conditions are expected. Bring a light jacket and check local conditions before boat trips.";
    }

    if (uv >= 6) {
        return "The sun may be strong. Bring sunscreen, sunglasses, and a hat for outdoor activities.";
    }

    if (temperature >= 18) {
        return "Conditions may be pleasant for sightseeing, walking tours, and exploring local neighborhoods.";
    }

    return "Pack comfortable clothes and a light jacket. Check the local forecast before heading outdoors.";
}


function average(values) {

    const validValues = values.filter(
        value => Number.isFinite(value)
    );

    if (validValues.length === 0) {
        return null;
    }

    const total = validValues.reduce(
        (sum, value) => sum + value,
        0
    );

    return total / validValues.length;
}


function mostCommon(values) {

    const validValues = values.filter(
        value => Number.isFinite(value)
    );

    if (validValues.length === 0) {
        return 1;
    }

    const counts = {};

    validValues.forEach(value => {

        const rounded = Math.round(value);

        counts[rounded] = (counts[rounded] || 0) + 1;

    });

    return Number(
        Object.keys(counts).sort(
            (a, b) => counts[b] - counts[a]
        )[0]
    );
}

function extractWeather(daily) {

    const temperature = average(
        daily.temperature_2m_mean || []
    );

    const feels = average(
        daily.apparent_temperature_mean || []
    );

    if (temperature === null || feels === null) {
        throw new Error("Weather information is incomplete.");
    }

    return {
        temperature: temperature,

        feelsLike: feels,

        rain: average(
            daily.precipitation_sum || []
        ) ?? 0,

        wind: average(
            daily.wind_speed_10m_max || []
        ) ?? 0,

        uv: average(
            daily.uv_index_max || []
        ) ?? 0,

        code: mostCommon(
            daily.weather_code || []
        )
    };
}


function formatDate(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function createURL(baseURL, parameters) {

    const url = new URL(baseURL);

    Object.entries(parameters).forEach(
        ([key, value]) => {
            url.searchParams.set(key, value);
        }
    );

    return url;
}


async function fetchWeather(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            "Unable to connect to the weather service."
        );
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

    forecastLimit.setDate(
        forecastLimit.getDate() + 15
    );

    const endDate = forecastLimit < lastDayOfMonth
        ? forecastLimit
        : lastDayOfMonth;

    const url = createURL(
        "https://api.open-meteo.com/v1/forecast",
        {
            latitude: city.latitude,
            longitude: city.longitude,

            start_date: formatDate(startDate),
            end_date: formatDate(endDate),

            daily: dailyVariables,

            timezone: "auto"
        }
    );

    const result = await fetchWeather(url);

    if (
        !result.daily ||
        !result.daily.time ||
        result.daily.time.length === 0
    ) {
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

    const monthNumber = String(
        month + 1
    ).padStart(2, "0");


    const yearlyResults = await Promise.all(

        years.map(async year => {

            const lastDay = new Date(
                year,
                month + 1,
                0
            ).getDate();

            const startDate =
                `${year}-${monthNumber}-01`;

            const endDate =
                `${year}-${monthNumber}-${String(lastDay).padStart(2, "0")}`;


            const url = createURL(
                "https://archive-api.open-meteo.com/v1/archive",
                {
                    latitude: city.latitude,
                    longitude: city.longitude,

                    start_date: startDate,
                    end_date: endDate,

                    daily: dailyVariables,

                    timezone: "auto"
                }
            );

            const result = await fetchWeather(url);

            if (
                !result.daily ||
                !result.daily.time ||
                result.daily.time.length === 0
            ) {
                return null;
            }

            return extractWeather(result.daily);

        })

    );


    const validResults = yearlyResults.filter(Boolean);

    if (validResults.length === 0) {
        throw new Error(
            "No historical climate information was found."
        );
    }


    return {

        temperature: average(
            validResults.map(item => item.temperature)
        ),

        feelsLike: average(
            validResults.map(item => item.feelsLike)
        ),

        rain: average(
            validResults.map(item => item.rain)
        ),

        wind: average(
            validResults.map(item => item.wind)
        ),

        uv: average(
            validResults.map(item => item.uv)
        ),

        code: mostCommon(
            validResults.map(item => item.code)
        )

    };
}

function displayWeather(data, city, month, sourceText) {

    const condition = getWeatherInfo(data.code);

    weatherCityName.textContent = city.name;

    weatherMonth.textContent = monthNames[month];

    weatherIcon.textContent = condition.icon;

    weatherTemperature.textContent =
        `${Math.round(data.temperature)}°C`;

    weatherDescription.textContent =
        condition.description;

    feelsLike.textContent =
        `${Math.round(data.feelsLike)}°C`;

    rainfall.textContent =
        `${data.rain.toFixed(1)} mm`;

    windSpeed.textContent =
        `${Math.round(data.wind)} km/h`;

    uvIndex.textContent =
        data.uv.toFixed(1);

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

    weatherTip.textContent =
        "Preparing your weather information...";

    weatherStatus.classList.remove("error");

    weatherStatus.textContent =
        "Loading weather information...";
}
function showWeatherError(error) {

    console.error("Weather error:", error);

    weatherIcon.textContent = "🌤️";

    weatherTemperature.textContent = "--°C";

    weatherDescription.textContent =
        "Weather unavailable";

    feelsLike.textContent = "--°C";

    rainfall.textContent = "-- mm";

    windSpeed.textContent = "-- km/h";

    uvIndex.textContent = "--";

    weatherTip.textContent =
        "Weather information could not be loaded. Check your internet connection and try again.";

    weatherStatus.classList.add("error");

    weatherStatus.textContent =
        "Unable to retrieve weather data. Please try again.";
}

async function loadWeather() {

    const currentRequest = ++requestNumber;

    const city = cities[selectedCity];

    showLoading(city, selectedMonth);

    try {

        let data = await getCurrentForecast(
            city,
            selectedMonth
        );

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

        data = await getHistoricalWeather(
            city,
            selectedMonth
        );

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

        const buttonMonth = Number(
            button.dataset.month
        );

        button.classList.toggle(
            "active",
            buttonMonth === selectedMonth
        );

        button.setAttribute(
            "aria-pressed",
            buttonMonth === selectedMonth
        );

    });
}


monthButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedMonth = Number(
            button.dataset.month
        );

        updateActiveMonth();

        loadWeather();

    });

});

weatherCity.addEventListener("change", () => {

    selectedCity = weatherCity.value;

    loadWeather();

});

const navigationLinks = document.querySelectorAll(
    "nav a"
);

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

weatherCity.value = selectedCity;

updateActiveMonth();

loadWeather();
