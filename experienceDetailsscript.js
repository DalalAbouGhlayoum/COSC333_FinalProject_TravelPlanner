let detailContainer = document.getElementById("experienceDetail");

function renderSchedule(schedule = []) {
  if (!schedule.length) {
    return "<p>No plan for the day available yet.</p>";
  }

  return schedule
    .map(
      (item) => `
        <div class="schedule-item">
          <span class="schedule-time">${item.time}</span>
          <div class="schedule-info">
            <h4>${item.activity}</h4>
            <p>${item.details}</p>
          </div>
        </div>
      `
    )
    .join("");
}

async function loadExperienceDetails() {
  if (!detailContainer) return;

  let params = new URLSearchParams(window.location.search);
  let expId = Number(params.get("id"));

  if (!expId) {
    detailContainer.innerHTML = "<p>No experience selected.</p>";
    return;
  }

  try {
    let response = await fetch("data/experiences.json");
    if (!response.ok) {
      throw new Error("HTTP Error: " + response.status);
    }

    let experiences = await response.json();
    let exp = experiences.find((item) => item.id === expId);

    if (!exp) {
      detailContainer.innerHTML = "<p>Experience not found.</p>";
      return;
    }

    document.title = `${exp.title} | TripFolioGo`;

    let weatherText = exp.weather || "Weather info unavailable";

    detailContainer.innerHTML = `
      <img src="${exp.image}" alt="${exp.title}" class="detail-image">
      <h1 class="detail-title">${exp.title}</h1>
      <div class="detail-badges">
        <p class="detail-meta">${exp.destination} • ${exp.category}</p>
        <span class="detail-weather">${weatherText}</span>
      </div>
      <p class="detail-description">${exp.shortDescription}</p>

      <h2 class="schedule-heading">Plan for the Day</h2>
      <div class="schedule-list">
        ${renderSchedule(exp.schedule)}
      </div>
    `;
  } catch (error) {
    console.error(error);
    if (typeof showStatus === "function") {
      showStatus("Could not load experience details. " + error.message, "danger");
    } else {
      detailContainer.innerHTML = "<p>Could not load experience details.</p>";
    }
  }
}

loadExperienceDetails();

function openDialog(id) {
    document.getElementById(id).showModal();
}