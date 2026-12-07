
const params = new URLSearchParams(window.location.search);

const category = params.get("category");
const budget = Number(params.get("budget"));

const countryResults = document.getElementById("countryResults");
const resultsTitle = document.getElementById("resultsTitle");
const resultsDescription = document.getElementById("resultsDescription");

const destinations = [

    {
        name: "Italy",
        flag: "🇮🇹",
        min: 800,
        max: 1700,
        description: "Discover Rome's ancient landmarks, Venice's canals, beautiful coastlines, and delicious Italian cuisine.",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200"
    },

    {
        name: "France",
        flag: "🇫🇷",
        min: 900,
        max: 1900,
        description: "Explore Paris, the Eiffel Tower, charming villages, museums, and the beautiful French countryside.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200"
    },

    {
        name: "Greece",
        flag: "🇬🇷",
        min: 650,
        max: 1400,
        description: "Enjoy whitewashed villages, blue beaches, ancient history, and beautiful Greek islands.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200"
    },

    {
        name: "Turkey",
        flag: "🇹🇷",
        min: 450,
        max: 1000,
        description: "Experience Istanbul's famous landmarks, traditional markets, Turkish food, and Cappadocia's landscapes.",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200"
    },

    {
        name: "Maldives",
        flag: "🇲🇻",
        min: 1300,
        max: 3000,
        description: "Relax on tropical islands with crystal-clear water, white sandy beaches, and beautiful marine life.",
        image: "https://images.unsplash.com/photo-1574223706388-0e0f6f0390b2?auto=format&fit=crop&w=1200"
    },

    {
        name: "Bali, Indonesia",
        flag: "🇮🇩",
        min: 400,
        max: 1000,
        description: "Discover tropical beaches, green rice terraces, temples, waterfalls, and traditional Balinese culture.",
        image: "https://images.unsplash.com/photo-1622833065251-be0d3ceaea04?auto=format&fit=crop&w=1200"
    },

    {
        name: "Sri Lanka",
        flag: "🇱🇰",
        min: 350,
        max: 900,
        description: "Explore tea plantations, tropical beaches, wildlife, ancient temples, and scenic train journeys.",
        image: "https://images.unsplash.com/photo-1612862862126-865765df2ded?auto=format&fit=crop&w=1200"
    },

    {
        name: "Saudi Arabia",
        flag: "🇸🇦",
        min: 700,
        max: 1600,
        description: "Discover Riyadh, Jeddah, the historic landscapes of AlUla, and the country's cultural attractions.",
        image: "https://www.nationalgeographic.it/upload/ngi-hero/_DMD3872_.jpg"
    },

    {
        name: "Spain",
        flag: "🇪🇸",
        min: 700,
        max: 1500,
        description: "Enjoy Barcelona's architecture, Madrid's museums, beautiful beaches, and Spanish food.",
        image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200"
    },

    {
        name: "United Kingdom",
        flag: "🇬🇧",
        min: 1000,
        max: 2100,
        description: "Visit London's famous attractions, historic castles, museums, and charming British towns.",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200"
    },

    {
        name: "Sweden",
        flag: "🇸🇪",
        min: 1000,
        max: 2000,
        description: "Experience Stockholm's beautiful islands, Scandinavian design, forests, and peaceful scenery.",
        image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1200"
    },

    {
        name: "Japan",
        flag: "🇯🇵",
        min: 850,
        max: 1800,
        description: "Discover Tokyo's modern streets, Kyoto's traditional temples, Japanese gardens, and local cuisine.",
        image: "https://images.unsplash.com/photo-1595894427194-998804656179?auto=format&fit=crop&w=1200"
    },

    {
        name: "China",
        flag: "🇨🇳",
        min: 550,
        max: 1300,
        description: "Explore the Great Wall, historic cities, traditional architecture, and China's diverse landscapes.",
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200"
    },

    {
        name: "South Korea",
        flag: "🇰🇷",
        min: 750,
        max: 1500,
        description: "Experience Seoul's modern districts, traditional palaces, Korean food, and vibrant culture.",
        image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200"
    },

    {
        name: "India",
        flag: "🇮🇳",
        min: 250,
        max: 700,
        description: "Visit the Taj Mahal, colorful markets, historic temples, and discover India's rich food culture.",
        image: "https://images.unsplash.com/photo-1696679198508-118f1bc9c0f2?auto=format&fit=crop&w=1200"
    },

    {
        name: "UAE",
        flag: "🇦🇪",
        min: 900,
        max: 1900,
        description: "Discover Dubai's skyline, Abu Dhabi's landmarks, desert adventures, shopping, and modern attractions.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200"
    },

    {
        name: "Egypt",
        flag: "🇪🇬",
        min: 300,
        max: 750,
        description: "Explore the Pyramids of Giza, ancient temples, the Nile River, and Egypt's fascinating history.",
        image: "https://info.odeontours.com/images/excursion/super-cairo.jpg"
    },

    {
        name: "Thailand",
        flag: "🇹🇭",
        min: 350,
        max: 900,
        description: "Enjoy tropical islands, Bangkok's temples, street food, night markets, and beautiful beaches.",
        image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200"
    },

    {
        name: "USA",
        flag: "🇺🇸",
        min: 1100,
        max: 2400,
        description: "Explore famous cities, national parks, entertainment attractions, and diverse landscapes.",
        image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200"
    },

    {
        name: "Canada",
        flag: "🇨🇦",
        min: 1000,
        max: 2200,
        description: "Discover mountain scenery, beautiful lakes, national parks, and cities such as Toronto and Vancouver.",
        image: "https://banfflakelouise.bynder.com/m/1b62cdbcee223d7b/1000x745_jpg-2022_MoraineLake_sightseeing_SamanthaReid.jpg"
    },

    {
        name: "Mexico",
        flag: "🇲🇽",
        min: 450,
        max: 1100,
        description: "Explore colorful towns, Mayan ruins, beautiful beaches, traditional markets, and Mexican cuisine.",
        image: "https://images.unsplash.com/photo-1657203876265-0260e271bc6b?auto=format&fit=crop&w=1200"
    },

    {
        name: "Brazil",
        flag: "🇧🇷",
        min: 500,
        max: 1200,
        description: "Experience Rio de Janeiro, tropical beaches, waterfalls, lively festivals, and Brazilian culture.",
        image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200"
    },

    {
        name: "Lebanon",
        flag: "🇱🇧",
        min: 400,
        max: 1000,
        description: "Discover coastal towns, mountain landscapes, historic sites, traditional villages, and Lebanese food.",
        image: "https://www.lebanontours.online/uploads/1/0/3/7/10373098/arches-pigeon-rocks-beirut_11.jpg"
    },

    {
        name: "Palestine",
        flag: "🇵🇸",
        min: 400,
        max: 1000,
        description: "Explore historic architecture, cultural heritage, traditional markets, and meaningful historical sites.",
        image: "https://images.unsplash.com/photo-1614517453351-6c1522fc7a56?auto=format&fit=crop&w=1200"
    },

    {
        name: "Syria",
        flag: "🇸🇾",
        min: 350,
        max: 900,
        description: "Discover historic architecture, traditional markets, cultural heritage, and ancient landmarks.",
        image: "https://images.unsplash.com/photo-1562457141-8c1df886f92c?auto=format&fit=crop&w=1200"
    },

    {
        name: "Vietnam",
        flag: "🇻🇳",
        min: 300,
        max: 850,
        description: "Explore Ha Long Bay, beautiful beaches, lively cities, traditional markets, and Vietnamese food.",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200"
    },

    {
        name: "Nepal",
        flag: "🇳🇵",
        min: 300,
        max: 800,
        description: "Discover the Himalayan mountains, peaceful lakes, hiking trails, temples, and traditional villages.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200"
    },

    {
        name: "Morocco",
        flag: "🇲🇦",
        min: 450,
        max: 1000,
        description: "Experience Marrakech's colorful markets, desert adventures, traditional architecture, and Moroccan cuisine.",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200"
    },

    {
        name: "Portugal",
        flag: "🇵🇹",
        min: 700,
        max: 1400,
        description: "Explore Lisbon's colorful streets, coastal towns, historic buildings, beautiful beaches, and Portuguese food.",
        image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200"
    },

    {
        name: "Georgia",
        flag: "🇬🇪",
        min: 400,
        max: 900,
        description: "Discover Tbilisi's old town, mountain landscapes, traditional food, historic churches, and beautiful scenery.",
        image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1200"
    }

];

let matchingCountries = [];

if (Number.isFinite(budget) && budget > 0) {

    if (category === "below") {

        matchingCountries = destinations.filter(country =>
            country.min < budget
        );

        resultsTitle.textContent = "Countries Below Your Budget";

    } else if (category === "within") {

        matchingCountries = destinations.filter(country =>
            country.min <= budget && country.max >= budget
        );

        resultsTitle.textContent = "Countries Within Your Budget";

    } else if (category === "above") {

        matchingCountries = destinations.filter(country =>
            country.min > budget
        );

        resultsTitle.textContent = "Countries Above Your Budget";

    } else {

        resultsTitle.textContent = "Invalid Category";

    }

    resultsDescription.textContent =
        "Your selected budget is $" + budget.toLocaleString("en-US");

} else {

    resultsTitle.textContent = "Invalid Budget";

    resultsDescription.textContent =
        "Please return to the homepage and enter a valid budget.";

}

if (matchingCountries.length > 0) {

    matchingCountries.forEach(function (country) {

        const card = document.createElement("div");
        card.className = "country-card";

        const image = document.createElement("img");

        image.src = country.image;
        image.alt = country.name + " - " + country.description;
        image.loading = "lazy";

        image.onerror = function () {
            image.alt = "Image unavailable for " + country.name;
            image.style.display = "none";
        };

        const info = document.createElement("div");
        info.className = "country-info";

        const title = document.createElement("h2");
        title.textContent = country.flag + " " + country.name;

        const description = document.createElement("p");
        description.textContent = country.description;

        const price = document.createElement("span");
        price.className = "country-budget";

        price.textContent =
            "Estimated budget: $" +
            country.min.toLocaleString("en-US") +
            " – $" +
            country.max.toLocaleString("en-US");

        info.appendChild(title);
        info.appendChild(description);
        info.appendChild(price);

        card.appendChild(image);
        card.appendChild(info);

        countryResults.appendChild(card);

    });

} else if (
    category === "below" ||
    category === "within" ||
    category === "above"
) {

    const message = document.createElement("div");
    message.className = "no-results";

    if (category === "below") {

        message.textContent =
            "No countries were found below your budget range. Try increasing your budget.";

    } else if (category === "within") {

        message.textContent =
            "No countries were found within your budget range. Try changing your budget.";

    } else {

        message.textContent =
            "No countries were found above your budget range. Try lowering your budget.";

    }

    countryResults.appendChild(message);

} else {

    countryResults.innerHTML =
        '<div class="no-results">Please return to the homepage and select a valid budget category.</div>';

}
