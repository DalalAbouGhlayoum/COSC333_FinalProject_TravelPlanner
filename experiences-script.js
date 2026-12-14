let searchInput = document.getElementById("experienceSearch")
let searchBtn = document.getElementById("searchBtn")
let cardContainer = document.querySelector(".experience-container");
let noResults = document.createElement("p");
let searched = "searchedexperience";
let allExperiences = [];

function filterExperiences() {
  let theSearch = searchInput.value
  let cleanedSearch = searchInput.value.trim().toLowerCase();
  let experienceCards = cardContainer.querySelectorAll(".experience-card");
  let results = 0;

  localStorage.setItem(searched, theSearch);

  experienceCards.forEach((card) => {
    let title = card.querySelector("h3").textContent.toLowerCase();
    let description = card.querySelector("p").textContent.toLowerCase();

    if (title.includes(cleanedSearch) || description.includes(cleanedSearch)) {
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
    noResults.remove();
  }
}

async function loadExperiences(){
    if (!cardContainer) return;

    try{
        let response = await fetch("data/experiences.json")

        if(!response.ok){
            throw new Error("HTTP Error: " + response.status)
        }

        let data = await response.json();
        allExperiences = data;

        if(allExperiences.length === 0){
            cardContainer.innerHTML = "<p>No featured experiences available.</p>"
            return;
        }

        cardContainer.innerHTML = "";
        allExperiences.forEach((exp)=>{
            cardContainer.appendChild(createCard(exp));
        })

        filterExperiences();
    }
    catch (error) {
    console.error(error);
    showStatus("Could not load featured experiences. " + error.message, "danger");
  }
}

function createCard(exp) {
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

searchBtn.addEventListener("click", filterExperiences);
searchInput.addEventListener("keydown", (event)=>{

    if(event.key === "Enter"){
        filterExperiences();
    }
})

let savedSearch = localStorage.getItem(searched);
if(savedSearch !== null){
  searchInput.value = savedSearch
}


loadExperiences();

function openDialog(id) {
    document.getElementById(id).showModal();
}