let searchInput = document.getElementById("experienceSearch")
let experienceCards = document.querySelectorAll(".experience-card");
let searchBtn = document.getElementById("searchBtn")
let cardContainer = document.getElementById("experiences")
let noResults = document.createElement("p");
let allExperiences = [];

function filterExperiences(){
    let experienceSearch = searchInput.value.trim().toLowerCase();
    let results = 0;
    experienceCards.forEach(function (card) {
        let experience = card.querySelector("h3").textContent.toLowerCase();
        let description = card.querySelector("p").textContent.toLowerCase();
        if (experience.includes(experienceSearch) || description.includes(experienceSearch)) {
            card.style.display = "";
            results++;
        } else {
            card.style.display = "none";
        }
    });

    if (results === 0) {
        noResults.textContent = "No experiences found.";
        cardContainer.appendChild(noResults);
    } else {
        noResults.textContent = "";
    }
}

async function loadExperiences(){
    showStatus("Loading Experiences...", "info")
}


searchBtn.addEventListener("click", filterExperiences)
