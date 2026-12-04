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
