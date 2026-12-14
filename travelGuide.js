async function loadGuides() {  //async allows us to await since json file takes time to load so we wait before we use its data
    try {
        let response = await fetch("data/guides.json");  //fetch sends a retrieve request for json file
        //await pauses the function execution until the request finished
        //respone stores the server's response which stores the json but not converted into js
        if (!response.ok) { //retrieval unsuccessful then,
            throw new Error("HTTP Error: " + response.status);
        }

        let guides = await response.json(); //reads body of response and parses json text into js
        let selectedGuide = localStorage.getItem("selectedGuide")  // we get the id of card selected homepage
        let guide = guides.find(item => item.id === selectedGuide) // we search for that id in travelGuide array
        if (!guide) {
            guideHeader.innerHTML = "<p>Guide not found.</p>";
            return;
        }

        guideRender(guide, guides)

    } catch (error) {
        console.error(error);
    }
}


let guideHeader = document.getElementById("guideHeader")
let guideData = document.getElementById("guideData")
let relatedGuides = document.getElementById("relatedGuides")


function guideRender(guide, guides) {
    guideHeader.innerHTML = `
     <img src="images/TravelGuideImage.png" alt="Image of travel Guide">
     <h1>${guide.title}</h1>
     <p>${guide.introduction}</p>
`;
    // map goings through each point and creates an element for it (it creates an array of strings)
    //join combines them into one string and inserts the whole thing to the HTML
    guideData.innerHTML = `
    <div id="sectionsContainer">
        ${guide.sections.map(section => `
            <div class="data">
                <h2>${section.heading}</h2>
                <ul>
                    ${section.points.map(point => `<li>${point}</li>`).join("")}
                </ul>
            </div>
        `).join("")}
    </div>
   <div class="quickTips">
        <h2>Quick Tips</h2>
         <ul>
             ${guide.quickTips.map(tip => `<li>${tip}</li>`).join("")} 
         </ul>
   </div>
  `

    let relatedHTML = "";
    guide.relatedGuides.forEach(id => {
        let relatedGuide = guides.find(guide => guide.id === id);
        if (relatedGuide) {
            relatedHTML += `
        <div class="relatedCard">
        <img src="${relatedGuide.image}" alt="">
        <h3>${relatedGuide.title}</h3>
        <button onclick="openRelatedGuide('${relatedGuide.id}')">Explore</button>
        </div>
        `
        }
    })

    relatedGuides.innerHTML = `
    <h2>Related Guides</h2>
    <div id="cards">
        ${relatedHTML}
     </div>
`
}

function openRelatedGuide(guideId) {
    localStorage.setItem("selectedGuide", guideId)
    window.location.href = "travelGuide.html"
}

loadGuides()

function openDialog(id) {
    document.getElementById(id).showModal();
}



