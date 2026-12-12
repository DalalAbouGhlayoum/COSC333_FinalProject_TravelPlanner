const travelStyles = {
    beach: {
        title: "Beach & Relaxation",
        description: "Escape to tropical islands, beautiful beaches, and peaceful coastal destinations.",
        countries: ["Maldives", "Bali", "Sri Lanka", "Thailand", "Greece", "Italy", "Turkey", "Lebanon", "Spain"]
    },
    adventure: {
        title: "Adventure & Nature",
        description: "Discover breathtaking landscapes, outdoor adventures, and natural wonders.",
        countries: ["Sri Lanka", "Thailand", "Canada", "Brazil", "Japan", "China", "Lebanon", "Sweden", "Saudi Arabia"]
    },
    history: {
        title: "History & Culture",
        description: "Explore ancient civilizations, historical landmarks, and rich cultural traditions.",
        countries: ["Italy", "France", "Greece", "Turkey", "Egypt", "China", "India", "Japan", "Lebanon", "Palestine", "Syria", "Saudi Arabia"]
    },
    shopping: {
        title: "Shopping & City Life",
        description: "Experience exciting cities, famous shopping streets, and modern destinations.",
        countries: ["France", "United Kingdom", "Japan", "South Korea", "United States", "Italy", "Turkey", "Spain", "United Arab Emirates", "China", "Sweden"]
    },
    romantic: {
        title: "Romantic Getaways",
        description: "Find beautiful destinations for unforgettable romantic escapes.",
        countries: ["Italy", "France", "Greece", "Maldives", "Bali", "Sri Lanka", "Turkey", "Spain"]
    },
    food: {
        title: "Food & Gastronomy",
        description: "Taste authentic cuisines, discover local dishes, and enjoy unforgettable food experiences.",
        countries: ["Italy", "France", "Turkey", "Lebanon", "Thailand", "Japan", "India", "Greece", "Mexico", "Spain", "Sri Lanka", "China"]
    },
    family: {
        title: "Family Holidays",
        description: "Discover welcoming destinations filled with fun activities and memorable family experiences.",
        countries: ["United Arab Emirates", "Turkey", "Thailand", "France", "Italy", "Spain", "United States", "Canada", "Egypt", "Greece", "Japan", "Sri Lanka"]
    },
    nightlife: {
        title: "Nightlife",
        description: "Discover vibrant cities, exciting entertainment, and unforgettable nights.",
        countries: ["Spain", "United Arab Emirates", "United States", "Thailand", "France", "United Kingdom", "Lebanon", "Japan", "Greece", "Brazil", "South Korea", "Italy"]
    }
};

const countryData = {
    Italy: {
        code: "it",
        description: "Discover historic cities, beautiful coastlines, incredible architecture, and delicious Italian cuisine.",
        page: "italy.html"
    },
    France: {
        code: "fr",
        description: "Experience Paris, romantic streets, world-famous landmarks, and French culture.",
        page: "france.html"
    },
    Greece: {
        code: "gr",
        description: "Explore stunning islands, turquoise waters, ancient history, and traditional Greek villages.",
        page: "greece.html"
    },
    Turkey: {
        code: "tr",
        description: "Discover magnificent mosques, colorful bazaars, beautiful beaches, and rich traditions.",
        page: "turkey.html"
    },
    Maldives: {
        code: "mv",
        description: "Relax in a tropical paradise surrounded by crystal-clear waters and white sandy beaches."
    },
    Bali: {
        code: "id",
        description: "Discover tropical beaches, green rice terraces, temples, and peaceful island escapes."
    },
    "Sri Lanka": {
        code: "lk",
        description: "Experience tropical beaches, wildlife, tea plantations, and rich cultural traditions."
    },
    "Saudi Arabia": {
        code: "sa",
        description: "Discover historic heritage, beautiful landscapes, Makkah, and Madinah."
    },
    Spain: {
        code: "es",
        description: "Enjoy lively cities, sunny beaches, beautiful architecture, and exciting nightlife."
    },
    "United Kingdom": {
        code: "gb",
        description: "Explore historic landmarks, modern cities, royal attractions, and cultural experiences."
    },
    Sweden: {
        code: "se",
        description: "Discover Scandinavian design, beautiful forests, coastal towns, and Nordic culture."
    },
    Japan: {
        code: "jp",
        description: "Experience traditional temples, futuristic cities, Japanese cuisine, and beautiful nature."
    },
    China: {
        code: "cn",
        description: "Explore ancient wonders, impressive landscapes, and one of the world's oldest civilizations."
    },
    "South Korea": {
        code: "kr",
        description: "Discover modern cities, traditional palaces, shopping districts, and Korean food."
    },
    India: {
        code: "in",
        description: "Experience colorful traditions, historic monuments, diverse landscapes, and flavorful cuisine."
    },
    "United Arab Emirates": {
        code: "ae",
        description: "Discover luxury shopping, impressive skyscrapers, desert adventures, and modern attractions."
    },
    Egypt: {
        code: "eg",
        description: "Explore ancient pyramids, historical temples, the Nile, and fascinating Egyptian heritage.",
        page: "egypt.html"
    },
    Thailand: {
        code: "th",
        description: "Explore tropical islands, vibrant markets, temples, and delicious street food."
    },
    "United States": {
        code: "us",
        description: "Discover iconic cities, famous attractions, national parks, and diverse experiences."
    },
    Canada: {
        code: "ca",
        description: "Enjoy spectacular mountains, lakes, forests, and exciting outdoor activities."
    },
    Mexico: {
        code: "mx",
        description: "Discover ancient ruins, beautiful beaches, colorful traditions, and Mexican cuisine."
    },
    Brazil: {
        code: "br",
        description: "Experience tropical beaches, rainforests, colorful festivals, and vibrant cities."
    },
    Lebanon: {
        code: "lb",
        description: "Discover mountain landscapes, Mediterranean beaches, ancient ruins, and Lebanese cuisine."
    },
    Palestine: {
        code: "ps",
        description: "Discover historic cities, cultural traditions, and meaningful heritage sites."
    },
    Syria: {
        code: "sy",
        description: "Explore ancient architecture, historic cities, and rich cultural heritage."
    }
};

const params = new URLSearchParams(window.location.search);
const selectedStyle = params.get("style");
const styleInfo = travelStyles[selectedStyle];

const titleElement = document.getElementById("styleTitle");
const descriptionElement = document.getElementById("styleDescription");
const grid = document.getElementById("destinationGrid");
const countElement = document.getElementById("countryCount");

if (styleInfo) {
    titleElement.textContent = styleInfo.title;
    descriptionElement.textContent = styleInfo.description;
    countElement.textContent = styleInfo.countries.length + " destinations to discover";
    document.title = styleInfo.title + " | TripFolioGo";

    styleInfo.countries.forEach(function (countryName) {
        const country = countryData[countryName];

        if (!country) {
            return;
        }

        const card = document.createElement("article");
        card.className = "country-card";

        const image = document.createElement("img");
        image.src = "https://flagcdn.com/w640/" + country.code + ".png";
        image.alt = countryName + " flag";
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "country-content";

        const heading = document.createElement("h3");
        heading.textContent = countryName;

        const paragraph = document.createElement("p");
        paragraph.textContent = country.description;

        content.appendChild(heading);
        content.appendChild(paragraph);

        if (country.page) {
            const link = document.createElement("a");
            link.className = "explore-btn";
            link.href = country.page;
            link.textContent = "Explore Destination →";
            content.appendChild(link);
        } else {
            const label = document.createElement("span");
            label.className = "suggestion-label";
            label.textContent = "Destination suggestion";
            content.appendChild(label);
        }

        card.appendChild(image);
        card.appendChild(content);
        grid.appendChild(card);
    });
} else {
    titleElement.textContent = "Travel Style Not Found";
    descriptionElement.textContent = "Please return to the homepage and select a travel style.";
    countElement.textContent = "";

    grid.innerHTML = `
        <div class="no-results">
            <h3>No travel style selected</h3>
            <p>Please choose one of our travel styles to discover destinations.</p>
            <br>
            <a href="homepage.html#travel-style" class="explore-btn">Back to Travel Styles</a>
        </div>
    `;
}