const searchInput = document.getElementById("destinationSearch");
const searchButton = document.getElementById("searchBtn");

const countries = [
    ["Afghanistan", "af"], ["Albania", "al"], ["Algeria", "dz"], ["Andorra", "ad"],
    ["Angola", "ao"], ["Antigua and Barbuda", "ag"], ["Argentina", "ar"], ["Armenia", "am"],
    ["Australia", "au"], ["Austria", "at"], ["Azerbaijan", "az"], ["Bahamas", "bs"],
    ["Bahrain", "bh"], ["Bangladesh", "bd"], ["Barbados", "bb"], ["Belarus", "by"],
    ["Belgium", "be"], ["Belize", "bz"], ["Benin", "bj"], ["Bhutan", "bt"],
    ["Bolivia", "bo"], ["Bosnia and Herzegovina", "ba"], ["Botswana", "bw"], ["Brazil", "br"],
    ["Brunei", "bn"], ["Bulgaria", "bg"], ["Burkina Faso", "bf"], ["Burundi", "bi"],
    ["Cabo Verde", "cv"], ["Cambodia", "kh"], ["Cameroon", "cm"], ["Canada", "ca"],
    ["Central African Republic", "cf"], ["Chad", "td"], ["Chile", "cl"], ["China", "cn"],
    ["Colombia", "co"], ["Comoros", "km"], ["Congo", "cg"], ["Costa Rica", "cr"],
    ["Croatia", "hr"], ["Cuba", "cu"], ["Cyprus", "cy"], ["Czechia", "cz"],
    ["Democratic Republic of the Congo", "cd"], ["Denmark", "dk"], ["Djibouti", "dj"],
    ["Dominica", "dm"], ["Dominican Republic", "do"], ["Ecuador", "ec"], ["Egypt", "eg"],
    ["El Salvador", "sv"], ["Equatorial Guinea", "gq"], ["Eritrea", "er"], ["Estonia", "ee"],
    ["Eswatini", "sz"], ["Ethiopia", "et"], ["Fiji", "fj"], ["Finland", "fi"],
    ["France", "fr"], ["Gabon", "ga"], ["Gambia", "gm"], ["Georgia", "ge"],
    ["Germany", "de"], ["Ghana", "gh"], ["Greece", "gr"], ["Grenada", "gd"],
    ["Guatemala", "gt"], ["Guinea", "gn"], ["Guinea-Bissau", "gw"], ["Guyana", "gy"],
    ["Haiti", "ht"], ["Honduras", "hn"], ["Hungary", "hu"], ["Iceland", "is"],
    ["India", "in"], ["Indonesia", "id"], ["Iran", "ir"], ["Iraq", "iq"], ["Bali", "id"],
    ["Ireland", "ie"], ["Israel", "il"], ["Italy", "it"], ["Jamaica", "jm"],
    ["Japan", "jp"], ["Jordan", "jo"], ["Kazakhstan", "kz"], ["Kenya", "ke"],
    ["Kiribati", "ki"], ["Kuwait", "kw"], ["Kyrgyzstan", "kg"], ["Laos", "la"],
    ["Latvia", "lv"], ["Lebanon", "lb"], ["Lesotho", "ls"], ["Liberia", "lr"],
    ["Libya", "ly"], ["Liechtenstein", "li"], ["Lithuania", "lt"], ["Luxembourg", "lu"],
    ["Madagascar", "mg"], ["Malawi", "mw"], ["Malaysia", "my"], ["Maldives", "mv"],
    ["Mali", "ml"], ["Malta", "mt"], ["Marshall Islands", "mh"], ["Mauritania", "mr"],
    ["Mauritius", "mu"], ["Mexico", "mx"], ["Micronesia", "fm"], ["Moldova", "md"],
    ["Monaco", "mc"], ["Mongolia", "mn"], ["Montenegro", "me"], ["Morocco", "ma"],
    ["Mozambique", "mz"], ["Myanmar", "mm"], ["Namibia", "na"], ["Nauru", "nr"],
    ["Nepal", "np"], ["Netherlands", "nl"], ["New Zealand", "nz"], ["Nicaragua", "ni"],
    ["Niger", "ne"], ["Nigeria", "ng"], ["North Korea", "kp"], ["North Macedonia", "mk"],
    ["Norway", "no"], ["Oman", "om"], ["Pakistan", "pk"], ["Palau", "pw"],
    ["Palestine", "ps"], ["Panama", "pa"], ["Papua New Guinea", "pg"], ["Paraguay", "py"],
    ["Peru", "pe"], ["Philippines", "ph"], ["Poland", "pl"], ["Portugal", "pt"],
    ["Qatar", "qa"], ["Romania", "ro"], ["Russia", "ru"], ["Rwanda", "rw"],
    ["Saint Kitts and Nevis", "kn"], ["Saint Lucia", "lc"], ["Saint Vincent and the Grenadines", "vc"],
    ["Samoa", "ws"], ["San Marino", "sm"], ["Sao Tome and Principe", "st"],
    ["Saudi Arabia", "sa"], ["Senegal", "sn"], ["Serbia", "rs"], ["Seychelles", "sc"],
    ["Sierra Leone", "sl"], ["Singapore", "sg"], ["Slovakia", "sk"], ["Slovenia", "si"],
    ["Solomon Islands", "sb"], ["Somalia", "so"], ["South Africa", "za"], ["South Korea", "kr"],
    ["South Sudan", "ss"], ["Spain", "es"], ["Sri Lanka", "lk"], ["Sudan", "sd"],
    ["Suriname", "sr"], ["Sweden", "se"], ["Switzerland", "ch"], ["Syria", "sy"],
    ["Tajikistan", "tj"], ["Tanzania", "tz"], ["Thailand", "th"], ["Timor-Leste", "tl"],
    ["Togo", "tg"], ["Tonga", "to"], ["Trinidad and Tobago", "tt"], ["Tunisia", "tn"],
    ["Turkey", "tr"], ["Turkmenistan", "tm"], ["Tuvalu", "tv"], ["Uganda", "ug"],
    ["Ukraine", "ua"], ["United Arab Emirates", "ae"], ["United Kingdom", "gb"],
    ["United States", "us"], ["Uruguay", "uy"], ["Uzbekistan", "uz"], ["Vanuatu", "vu"],
    ["Vatican City", "va"], ["Venezuela", "ve"], ["Vietnam", "vn"], ["Yemen", "ye"],
    ["Zambia", "zm"], ["Zimbabwe", "zw"]
];

const countryPages = {
    france: "france.html",
    turkey: "turkey.html",
    türkiye: "turkey.html",
    greece: "greece.html",
    italy: "italy.html",
    maldives: "maldives.html",
    egypt: "egypt.html"
};

const searchSection = document.createElement("section");
searchSection.id = "searchResultsSection";
searchSection.className = "search-results-section";
searchSection.style.display = "none";

searchSection.innerHTML = `
    <div class="search-results-intro">
        <p class="search-results-label">EXPLORE THE WORLD</p>
        <h2>Discover Your Destination</h2>
        <p>Explore countries from around the world and find your next adventure.</p>
    </div>
    <div class="search-results-grid" id="searchResultsGrid"></div>
`;

const heroSection = document.querySelector(".hero");

if (heroSection) {
    heroSection.insertAdjacentElement("afterend", searchSection);
}

const searchResultsGrid = document.getElementById("searchResultsGrid");

function searchDestinations() {
    const searchWord = searchInput.value.trim().toLowerCase();

    searchResultsGrid.innerHTML = "";

    if (searchWord === "") {
        searchSection.style.display = "none";
        return;
    }

    const matches = countries.filter(function (country) {
        const countryName = country[0].toLowerCase();

        return countryName.includes(searchWord) ||
            (countryName === "malaysia" && searchWord === "malysia") ||
            (countryName === "turkey" && searchWord === "türkiye");
    });

    searchSection.style.display = "block";

    if (matches.length === 0) {
        searchResultsGrid.innerHTML = `
            <div class="search-no-results">
                <h3>No countries found</h3>
                <p>Check the spelling or try another country name.</p>
            </div>
        `;
    } else {
        matches.forEach(function (country) {
            const countryName = country[0];
            const countryCode = country[1];
            const page = countryPages[countryName.toLowerCase()];

            const card = document.createElement(page ? "a" : "div");
            card.className = "search-result-card";

            if (page) {
                card.href = page;
            } else {
                card.classList.add("suggested-country");
            }

            const image = document.createElement("img");
            image.src = "https://flagcdn.com/w640/" + countryCode + ".png";
            image.alt = countryName + " flag";
            image.loading = "lazy";

            const content = document.createElement("div");
            content.className = "search-result-content";

            const title = document.createElement("h3");
            title.textContent = countryName;

            const description = document.createElement("p");
            description.textContent = "Discover the culture, attractions, landscapes, and experiences of " + countryName + ".";

            const action = document.createElement("span");
            action.className = "search-result-action";
            action.textContent = page ? "Explore Destination →" : "Destination Suggestion";

            content.appendChild(title);
            content.appendChild(description);
            content.appendChild(action);

            card.appendChild(image);
            card.appendChild(content);

            searchResultsGrid.appendChild(card);
        });
    }

    searchSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

searchButton.addEventListener("click", searchDestinations);

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchDestinations();
    }
});

const budgetInput = document.getElementById("budgetAmount");
const budgetResults = document.getElementById("budgetResults");
const budgetButton = document.getElementById("budgetBtn");

if (budgetButton) {
    budgetButton.addEventListener("click", function () {
        const amount = Number(budgetInput.value.trim());

        if (
            budgetInput.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {
            alert("Please enter a valid number greater than 0.");
            budgetResults.innerHTML = "";
            budgetInput.focus();
            return;
        }

        budgetResults.innerHTML = `
            <a href="budget-results.html?category=below&budget=${amount}" class="budget-category below">
                <h3>Below Your Budget</h3>
                <p>Under $${amount.toLocaleString("en-US")}</p>
            </a>

            <a href="budget-results.html?category=within&budget=${amount}" class="budget-category within">
                <h3>Within Your Budget</h3>
                <p>Around $${amount.toLocaleString("en-US")}</p>
            </a>

            <a href="budget-results.html?category=above&budget=${amount}" class="budget-category above">
                <h3>Above Your Budget</h3>
                <p>Over $${amount.toLocaleString("en-US")}</p>
            </a>
        `;

        budgetResults.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
}

const styleCards = document.querySelectorAll(".style-card");

styleCards.forEach(function (card) {
    card.addEventListener("click", function () {
        styleCards.forEach(function (item) {
            item.classList.remove("selected-style");
        });

        card.classList.add("selected-style");

        const selectedStyle = card.querySelector("h3").textContent;
        alert("Your selected travel style is: " + selectedStyle);
    });
});

const reviewForm = document.getElementById("reviewForm");
const reviewContainer = document.querySelector(".review-container");
const reviewMessage = document.getElementById("reviewMessage");

if (reviewForm) {
    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("reviewName").value.trim();
        const review = document.getElementById("reviewText").value.trim();

        const selectedRating = document.querySelector('input[name="rating"]:checked');

        if (!selectedRating) {
            reviewMessage.textContent = "Please select a star rating.";
            return;
        }

        const rating = Number(selectedRating.value);
        const newCard = document.createElement("div");
        newCard.classList.add("review-card");

        const reviewerName = document.createElement("h3");
        reviewerName.textContent = name;

        const stars = document.createElement("p");
        stars.classList.add("stars");
        stars.textContent = "★".repeat(rating);

        const reviewParagraph = document.createElement("p");
        reviewParagraph.textContent = review;

        newCard.appendChild(reviewerName);
        newCard.appendChild(stars);
        newCard.appendChild(reviewParagraph);

        reviewContainer.appendChild(newCard);

        reviewMessage.textContent = "Thank you for sharing your experience!";
        reviewForm.reset();
    });
}

const animatedElements = document.querySelectorAll(
    ".destination-card, .style-card, .experience-card, .guide-card, .benefit, .review-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    animatedElements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

//Travel Guide

const travelGuides = [
    {
        id: "booking",
        title: "Booking Your Trip",
        image: "images/BookingPic.png",
        description: "Learn how to find flights and choose the right accommodation."
    },
    {
        id: "airport",
        title: "Airport Guide",
        image: "images/AirportGuide.png",
        description: "Understand check-in, security, boarding, and baggage claim."
    },
    {
        id: "transportation",
        title: "Transportation Abroad",
        image: "images/TransportAbroad.png",
        description: "Explore trains, buses, taxis, and rental cars."
    },
    {
        id: "accommodation",
        title: "Accommodation Guide",
        image: "images/Accomdation.jpg",
        description: "Find the right place to stay during your trip."
    },
    {
        id: "budget",
        title: "Budget Management",
        image: "images/BudgetManagement.png",
        description: "Manage your travel expenses and avoid overspending."
    },
    {
        id: "travel-safety",
        title: "Travel Safety",
        image: "images/TravelSafety.png",
        description: "Learn how to protect yourself and your belongings."
    },
    {
        id: "cultural-etiquette",
        title: "Cultural Etiquette",
        image: "images/Cultural.png",
        description: "Discover local customs and traditions."
    },
    {
        id: "solo",
        title: "Solo Travel Guide",
        image: "images/SoloTravel.png",
        description: "Get tips for planning and enjoying solo trips."
    },
    {
        id: "first-time",
        title: "First-Time Traveler Guide",
        image: "images/FirstTime.png",
        description: "Everything beginners should know before traveling."
    },
    {
        id: "sustainable",
        title: "Sustainable Travel",
        image: "images/SustainableTravel.png",
        description: "Discover ways to travel responsibly."
    }
];

const guideContainer=document.getElementById("guide-container")

travelGuides.forEach(guide=>{

    guideContainer.innerHTML+=`
    <article class="guide-card">
                <img src="${guide.image}" alt="">
                <h3>${guide.title}</h3>
                <p>${guide.description}</p>
                <a href="travelGuide.html" onclick="openGuide('${guide.id}')">Read More</a>
            </article>
    `
})

function openGuide(guideId)
{
    localStorage.setItem("selectedGuide",guideId)
}

//Travel Guide

//Featured Experiences created by Jad
let featuredContainer = document.getElementById("featuredExperiences")
let allExperiences = []

async function loadFeaturedExperiences(){
    if (!featuredContainer) return;

    try{
        let response = await fetch("data/experiences.json")

        if(!response.ok){
            throw new Error("HTTP Error: " + response.status)
        }

        let data = await response.json();
        let featuredData = data.filter((exp)=> exp.featured).slice(0,6);

        if(featuredData.length === 0){
            featuredContainer.innerHTML = "<p>No featured experiences available.</p>"
            return;
        }

        featuredContainer.innerHTML = "";
        featuredData.forEach((exp)=>{
            featuredContainer.appendChild(createFeaturedCard(exp));
        })
    }
    catch (error) {
    console.error(error);
    showStatus("Could not load featured experiences. " + error.message, "danger");
  }
}

function createFeaturedCard(exp) {
  let card = document.createElement("a");
  card.className = "experience-card";
  card.href = `experienceDetails.html?id=${exp.id}`;

  card.innerHTML = `
    <img src="${exp.image}" alt="${exp.title}">
    <h3>${exp.title}</h3>
    <p>${exp.shortDescription}</p>
  `;

  return card;
}

loadFeaturedExperiences();
// Featured Experiences