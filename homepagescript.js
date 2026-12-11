const searchInput = document.getElementById("destinationSearch");
const searchButton = document.getElementById("searchBtn");
const destinationCards = document.querySelectorAll(".destination-card");
const destinationMessage = document.createElement("p");
destinationMessage.id = "destinationMessage";
document.querySelector(".destination-container")
    .insertAdjacentElement("afterend", destinationMessage);

function filterDestinations() {
    const searchWord = searchInput.value.trim().toLowerCase();
    let found = 0;
    destinationCards.forEach(function (card) {
        const country = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        if (country.includes(searchWord) || description.includes(searchWord)) {
            card.style.display = "";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    if (found === 0) {
        destinationMessage.textContent = "No destinations found. Try another search.";
    } else {
        destinationMessage.textContent = found + " destination(s) found.";
    }
}

searchButton.addEventListener("click", function () {
    filterDestinations();
    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });
});

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        filterDestinations();

        document.getElementById("destinations").scrollIntoView({
            behavior: "smooth"
        });
    }
});


const budgetInput = document.getElementById("budgetAmount");
const budgetResults = document.getElementById("budgetResults");

document.getElementById("budgetBtn").addEventListener("click", function () {

    const amount = Number(budgetInput.value.trim());

    if (
        budgetInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        budgetResults.innerHTML =
            '<p class="budget-error">Please enter a valid budget greater than 0.</p>';

        budgetInput.focus();
        return;
    }

    budgetResults.innerHTML = `
        <a href="budget-results.html?category=below&budget=${amount}"
           class="budget-category below">
            <h3>Below Your Budget</h3>
            <p>Under $${amount.toLocaleString("en-US")}</p>
        </a>

        <a href="budget-results.html?category=within&budget=${amount}"
           class="budget-category within">
            <h3>Within Your Budget</h3>
            <p>Around $${amount.toLocaleString("en-US")}</p>
        </a>

        <a href="budget-results.html?category=above&budget=${amount}"
           class="budget-category above">
            <h3>Above Your Budget</h3>
            <p>Over $${amount.toLocaleString("en-US")}</p>
        </a>
    `;

    budgetResults.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});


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

reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("reviewName").value.trim();
    const review = document.getElementById("reviewText").value.trim();
    const selectedRating = document.querySelector(
        'input[name="rating"]:checked'
    );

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
                <img src="${guide.image}" alt="Guide Image refering to the Title">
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
