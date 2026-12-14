// essentials: array of original cards.
//customChecklist: array of user-created cards.
// extraItems: array of user-created items.
//savedItems: object used to store states of the checkboxes
async function loadEssentials() {  //async allows us to await since json file takes time to load so we wait before we use its data
    try {
        let response = await fetch("data/travelEssentials.json");  //fetch sends a retrieve request for json file
        if (!response.ok) { //retrieval unsuccessful then,
            throw new Error("HTTP Error: " + response.status);
        }
        let essentials = await response.json(); //reads body of response and parses json text into js
             renderEssentials(essentials);
            customChecklists.forEach(card => {
            renderCustomCard(card);
            })
            extraItems.forEach(item => {
                renderExtraItem(item);
            });
            updateDropdown();
            restoreCheckboxes();
        
    } catch (error) {
        console.error(error);
    }
}

// iteration 1: checklist 1      card 1    iteration 2: checklist 2       card 1 + card 2 
// do checklist for each card then reset to do the cheklist of the 2nd card 

let cardsContainer = document.getElementById("cardsContainer");
function renderEssentials(essentials) {
    cardsContainer.innerHTML = "";
    essentials.forEach((card, cardIndex) => {
        let checklistHTML = "";
        card.items.forEach((item, itemIndex) => {
            checklistHTML += `                    
        <label class="checklist-item">        
        <input class="checkbox" type="checkbox" data-key="${cardIndex}-${itemIndex}"> 
        <span>${item}</span>
        </label>
        `;
        })

        cardsContainer.innerHTML += `
            <div class="card" data-card-id="${cardIndex}">
            <div class="card-top">
                <div class="card-pic">
                    <img src="${card.image}" alt="pic here">
                </div>
                <div class="card-details">
                    <h3>${card.title}</h3>
                    <p>${card.description}</p>
                    <p class="progress"> Completed 0/${card.items.length}</p>
                </div>
                <button class="arrowBtn">▼</button>
                </div>
                <div class="checklist-items" hidden>
                   ${checklistHTML}
                </div>
            </div>
    `
    })
}

let savedItems = JSON.parse(localStorage.getItem("travelCheckList")) || {}  // it tells us which item is checked [RETRIEVING] 


cardsContainer.addEventListener("click", event => {

    // OPEN AND CLOSE CHECKLIST
    if (event.target.classList.contains("arrowBtn")) {

        let card = event.target.closest(".card");
        let checklist = card.querySelector(".checklist-items");

        checklist.hidden = !checklist.hidden;

        event.target.textContent = checklist.hidden ? "▼" : "▲";
    }


    // DELETE CUSTOM CARD
    if (event.target.classList.contains("delete-card-btn")) {

        let card = event.target.closest(".card");
        let cardId = card.dataset.cardId;

        // Remove card from customChecklists
        customChecklists = customChecklists.filter(card => card.id !== cardId); // creates new array that keeps the cards that we want and removes the card we wna delete in local storage

        // Get all custom items belonging to this card
        let deletedItems = extraItems.filter(item => item.cardId === cardId); // we get all items of the card we wanna remove in a new array

        // Delete their saved checkbox states
        deletedItems.forEach(item => { // we loop through every item and delete its states in savedItems
            delete savedItems[item.key];
        });

        // Remove the items from extraItems
        extraItems = extraItems.filter(item => item.cardId !== cardId); // creates an array that keeps the items that arent assigned to card we wanna delete

        // Save updated data
        saveCustomData();

        localStorage.setItem("travelCheckList", JSON.stringify(savedItems)); // we did changes so we set again

        // Remove card from HTML
        card.remove();

        // Refresh dropdown
        updateDropdown();
    }

    // DELETE CUSTOM ITEM
    if (event.target.classList.contains("delete-item-btn")) {

        const key = event.target.dataset.key;
        const card = event.target.closest(".card");

        extraItems = extraItems.filter(item => item.key !== key); // Creates an array that includes only items of different key

        delete savedItems[key]; // delete the checkbox state

        saveCustomData(); //save again

        localStorage.setItem("travelCheckList", JSON.stringify(savedItems)); // made some changes so we save

        event.target.parentElement.remove(); // delete the whole div of the extra item

        updateProgress(card);
    }
});

let addBtn = document.getElementById("addBtn");
let createBtn = document.getElementById("createBtn");
let customTitle = document.getElementById("customTitle");
let customItem = document.getElementById("customItem");
let cardSelect = document.getElementById("cardSelect");

let customChecklists = JSON.parse(localStorage.getItem("customChecklists")) || []; // getItem from local storage, if theres anything then customchecklist is converted to an array else its an empty array.
let extraItems = JSON.parse(localStorage.getItem("extraChecklistItems")) || []; // which card does an item belongs to




function saveCustomData() {

    localStorage.setItem("customChecklists", JSON.stringify(customChecklists));  //Save the customDATA
    localStorage.setItem("extraChecklistItems", JSON.stringify(extraItems));

}




function updateProgress(card) {

    let checkboxes = card.querySelectorAll(".checkbox");
    let progress = card.querySelector(".progress");

    let completed = card.querySelectorAll(".checkbox:checked").length;  //updating the "Compeleted"

    progress.textContent = `Completed ${completed}/${checkboxes.length}`;

}



function updateDropdown() {

    cardSelect.innerHTML = `<option value="">Select a checklist</option>`;

    let cards = cardsContainer.querySelectorAll(".card"); // get all cards from here

    cards.forEach(card => {  // for each card we creating option for its name
        // we retreive the card using ID for identification
        cardSelect.innerHTML += `
            <option value="${card.dataset.cardId}">                    
                ${card.querySelector("h3").textContent}
            </option>
        `;

    });

}


function renderCustomCard(cardData) {

    //insert element in the end " beforeend" of cardsContainer.
    cardsContainer.insertAdjacentHTML("beforeend", `
        <div class="card" data-card-id="${cardData.id}">

            <div class="card-top">

                <div class="card-details">
                    <h3></h3>
                    <p>Your personal checklist</p>
                    <p class="progress">Completed 0/0</p>
                </div>

                <button class="arrowBtn">▼</button>
                 <button class="delete-card-btn">Delete Card</button>
            </div>

            <div class="checklist-items" hidden></div>

        </div>
    `);

    let newCard = cardsContainer.lastElementChild;
    newCard.querySelector("h3").textContent = cardData.title;

    updateDropdown();

}


// RESTORE CUSTOM CARDS

//customChecklists.forEach(card => {
//    renderCustomCard(card);
//});


// Here we create a checklist and push it to the array 

createBtn.addEventListener("click", () => {

    let title = customTitle.value.trim();

    if (title === "") {
        alert("Enter a checklist name!");
        return;
    }

    let newCard = {
        id: `custom-${Date.now()}-${Math.random()}`,
        title: title
    };

    customChecklists.push(newCard);

    saveCustomData();

    renderCustomCard(newCard);

    customTitle.value = "";

});


// when button is clicked then it adds a new one and renders it

addBtn.addEventListener("click", () => {

    let selectedCardId = cardSelect.value;
    let itemText = customItem.value.trim();

    if (selectedCardId === "" || itemText === "") {
        alert("Select a checklist and enter an item!");
        return;
    }

    let key = `extra-${Date.now()}-${Math.random()}`;

    extraItems.push({
        cardId: selectedCardId,
        text: itemText,
        key: key
    });

    saveCustomData();

    renderExtraItem({
        cardId: selectedCardId,
        text: itemText,
        key: key
    });

    customItem.value = "";

});

function renderExtraItem(item) {

    let selectedCard = cardsContainer.querySelector(  //selects a card by id
        `[data-card-id="${item.cardId}"]`
    );

    if (!selectedCard) return; // if it doesnt exist do nth
    //
    selectedCard.querySelector(".checklist-items").insertAdjacentHTML("beforeend", `
        <div class="custom-item-row">
        <label class="checklist-item">
            <input type="checkbox"
                   class="checkbox"
                   data-key="${item.key}"
                   ${savedItems[item.key] === true ? "checked" : ""}>
                   <span>${item.text}</span>
            <button class="delete-item-btn" data-key="${item.key}">-</button>
        </label>
        </div>
    `);

    updateProgress(selectedCard);
}


// This runs when the page loads

//extraItems.forEach(item => {
//    renderExtraItem(item);
//});


// this updates the dropdown when page is loaded

function restoreCheckboxes() {// here checkbox changes are handled
     let cards = cardsContainer.querySelectorAll(".card");
         cards.forEach(card => {
        let checkboxes = card.querySelectorAll(".checkbox")
        checkboxes.forEach(checkbox => {

            let key = checkbox.dataset.key;
            checkbox.checked = savedItems[key] || false;  // true||false=true [APPLYING]  LOADS IT 
        })
        updateProgress(card)
    })
}

cardsContainer.addEventListener("change", event => { // event is an object that has an info about what happened

    if (event.target.classList.contains("checkbox")) {  //event.target is element that triggered the event and we check if it has class checkbox

        let checkbox = event.target; // element is input
        let key = checkbox.dataset.key; // we take its key

        savedItems[key] = checkbox.checked; //we change its status

        localStorage.setItem("travelCheckList", JSON.stringify(savedItems)); // then we save changes

        updateProgress(checkbox.closest(".card")); // update the Completed nb/nb
        // closest goes to the element checkbox and then goes up searching upward through its parent elements with class .card
        // so we update the card. We can use selectorquery instead which searches for the element in a downward manner
    }
});


loadEssentials();

function openDialog(id) {
    document.getElementById(id).showModal();
}



