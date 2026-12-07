const weatherData = {
    Rome: {
        winter: { temp: 10, rain: 75, wind: 13 },
        spring: { temp: 17, rain: 55, wind: 12 },
        summer: { temp: 27, rain: 20, wind: 10 },
        autumn: { temp: 19, rain: 80, wind: 13 }
    },

    Venice: {
        winter: { temp: 6, rain: 55, wind: 15 },
        spring: { temp: 15, rain: 65, wind: 13 },
        summer: { temp: 25, rain: 65, wind: 12 },
        autumn: { temp: 15, rain: 85, wind: 15 }
    },

    Milan: {
        winter: { temp: 5, rain: 45, wind: 10 },
        spring: { temp: 16, rain: 85, wind: 11 },
        summer: { temp: 26, rain: 65, wind: 9 },
        autumn: { temp: 15, rain: 90, wind: 10 }
    },

    Florence: {
        winter: { temp: 8, rain: 60, wind: 10 },
        spring: { temp: 17, rain: 65, wind: 10 },
        summer: { temp: 27, rain: 30, wind: 9 },
        autumn: { temp: 17, rain: 90, wind: 11 }
    },

    Naples: {
        winter: { temp: 11, rain: 85, wind: 14 },
        spring: { temp: 18, rain: 55, wind: 12 },
        summer: { temp: 27, rain: 20, wind: 11 },
        autumn: { temp: 20, rain: 100, wind: 14 }
    },

    Palermo: {
        winter: { temp: 13, rain: 75, wind: 16 },
        spring: { temp: 19, rain: 45, wind: 14 },
        summer: { temp: 28, rain: 10, wind: 13 },
        autumn: { temp: 22, rain: 80, wind: 15 }
    }
};

const monthSeasons = {
    January: "winter",
    February: "winter",
    March: "spring",
    April: "spring",
    May: "spring",
    June: "summer",
    July: "summer",
    August: "summer",
    September: "autumn",
    October: "autumn",
    November: "autumn",
    December: "winter"
};

const monthTemperatureAdjustments = {
    January: -3,
    February: -2,
    March: -1,
    April: 0,
    May: 2,
    June: 3,
    July: 5,
    August: 5,
    September: 2,
    October: 0,
    November: -2,
    December: -3
};

const weatherCity = document.getElementById("weatherCity");
const monthButtons = document.querySelectorAll(".month-btn");

const weatherIcon = document.getElementById("weatherIcon");
const weatherTemperature = document.getElementById("weatherTemperature");
const weatherDescription = document.getElementById("weatherDescription");
const weatherCityName = document.getElementById("weatherCityName");

const feelsLike = document.getElementById("feelsLike");
const rainfall = document.getElementById("rainfall");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");
const weatherTip = document.getElementById("weatherTip");

let selectedMonth = "January";

function updateWeather() {
    const city = weatherCity.value;
    const season = monthSeasons[selectedMonth];

    const weather = weatherData[city][season];

    const temperature =
        weather.temp + monthTemperatureAdjustments[selectedMonth];

    const feelsTemperature = temperature - 1;

    let description;
    let icon;
    let tip;
    let uv;

    if (temperature >= 27) {
        description = "Hot and sunny";
        icon = "☀️";
        tip = "Stay hydrated, wear sunscreen and explore outdoor attractions early or late in the day.";
        uv = 8;
    } else if (temperature >= 20) {
        description = "Warm and pleasant";
        icon = "🌤️";
        tip = "A great time for sightseeing, outdoor dining and exploring the city.";
        uv = 6;
    } else if (temperature >= 14) {
        description = "Mild weather";
        icon = "⛅";
        tip = "Bring a light jacket and enjoy comfortable walks around the city.";
        uv = 4;
    } else if (temperature >= 8) {
        description = "Cool weather";
        icon = "🌥️";
        tip = "Pack warm layers and enjoy museums, cafés and indoor attractions.";
        uv = 2;
    } else {
        description = "Cold weather";
        icon = "🌧️";
        tip = "Bring a warm coat and check the weather before planning outdoor activities.";
        uv = 1;
    }

    if (weather.rain >= 80) {
        description = "Rainy conditions";
        icon = "🌧️";
        tip = "Carry an umbrella and consider indoor attractions and museums.";
    } else if (weather.rain >= 60 && temperature < 20) {
        description = "Cloudy with possible rain";
        icon = "🌦️";
    }

    weatherIcon.textContent = icon;
    weatherTemperature.textContent = `${temperature}°C`;
    weatherDescription.textContent = description;
    weatherCityName.textContent = city;

    feelsLike.textContent = `${feelsTemperature}°C`;
    rainfall.textContent = `${weather.rain} mm`;
    windSpeed.textContent = `${weather.wind} km/h`;
    uvIndex.textContent = uv;

    weatherTip.textContent = tip;
}

weatherCity.addEventListener("change", updateWeather);

monthButtons.forEach(button => {
    button.addEventListener("click", function () {
        monthButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        selectedMonth = this.dataset.month;

        updateWeather();
    });
});

updateWeather();

const daysInput = document.getElementById("days");
const peopleInput = document.getElementById("people");
const dailyInput = document.getElementById("daily");

const calculateButton = document.getElementById("calculate");
const budgetResult = document.getElementById("budget-result");

calculateButton.addEventListener("click", function () {

    const days = Number(daysInput.value);
    const people = Number(peopleInput.value);
    const dailyBudget = Number(dailyInput.value);

    if (
        daysInput.value === "" ||
        peopleInput.value === "" ||
        dailyInput.value === "" ||
        !Number.isInteger(days) ||
        !Number.isInteger(people) ||
        days <= 0 ||
        people <= 0 ||
        dailyBudget <= 0 ||
        !Number.isFinite(dailyBudget)
    ) {
        budgetResult.textContent =
            "Please enter valid positive numbers in all fields.";

        return;
    }

    const total = days * people * dailyBudget;

    budgetResult.textContent =
        `Estimated total: €${total.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
});
