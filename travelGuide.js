
const travelGuide = [
    {
        id: "booking",
        title: "Booking Your Trip",
        image: "images/BookingPic.png",
        introduction: "Planning a trip starts with making the right reservations. Knowing when and how to book can help you save money and avoid unnecessary stress.",

        sections: [
            {
                heading: "Finding Flights",
                points: [
                    "Compare prices using different flight-search platforms.",
                    "Book early, especially during peak travel seasons.",
                    "Be flexible with travel dates to find cheaper options.",
                    "Check baggage allowances before purchasing tickets.",
                    "Review cancellation and change policies."
                ]
            },
            {
                heading: "Choosing Accommodation",
                points: [
                    "Compare hotels, hostels, and vacation apartments.",
                    "Check the location and distance from attractions.",
                    "Read reviews from previous guests.",
                    "Check whether breakfast, Wi-Fi, and other services are included."
                ]
            },
            {
                heading: "Booking Tips",
                points: [
                    "Double-check your travel dates and passenger details.",
                    "Use trusted booking websites.",
                    "Keep confirmation emails and reservation numbers.",
                    "Check passport and visa requirements before booking."
                ]
            }
        ],

        quickTips: [
            "Compare prices before making a reservation.",
            "Avoid suspiciously cheap offers.",
            "Keep digital copies of all bookings."
        ],

        relatedGuides: ["airport", "budget", "accommodation"]
    },

    {
        id: "airport",
        title: "Airport Guide",
        image: "images/AirportGuide.png",
        introduction: "Airports can be confusing, especially when traveling for the first time. Understanding the airport process will make your journey easier and more comfortable.",

        sections: [
            {
                heading: "Check-in",
                points: [
                    "Arrive at the airport early.",
                    "Present your passport and flight details.",
                    "Check in online when available.",
                    "Drop off your checked luggage at the airline counter."
                ]
            },
            {
                heading: "Security Check",
                points: [
                    "Prepare your boarding pass and identification.",
                    "Follow airport liquid restrictions.",
                    "Remove prohibited items from your carry-on.",
                    "Follow security staff instructions."
                ]
            },
            {
                heading: "Boarding",
                points: [
                    "Check your departure gate.",
                    "Pay attention to boarding announcements.",
                    "Have your boarding pass ready.",
                    "Board when your group is called."
                ]
            },
            {
                heading: "Baggage Claim",
                points: [
                    "Follow the baggage claim signs.",
                    "Check the display for your flight number.",
                    "Make sure your luggage belongs to you.",
                    "Report missing or damaged luggage immediately."
                ]
            }
        ],

        quickTips: [
            "Keep your passport somewhere accessible.",
            "Take a picture of your checked luggage.",
            "Monitor flight updates regularly."
        ],

        relatedGuides: ["booking", "transportation", "first-time"]
    },

    {
        id: "transportation",
        title: "Transportation Abroad",
        image: "images/TransportAbroad.png",
        introduction: "Getting around a foreign country can be exciting. Choosing the right transportation helps you save time, money, and effort.",

        sections: [
            {
                heading: "Trains",
                points: [
                    "Check schedules and ticket prices.",
                    "Book high-speed trains in advance.",
                    "Learn how to use local train stations.",
                    "Validate tickets when required."
                ]
            },
            {
                heading: "Buses",
                points: [
                    "Research local bus routes.",
                    "Check whether tickets can be purchased onboard.",
                    "Keep small change if necessary.",
                    "Use navigation apps to follow your route."
                ]
            },
            {
                heading: "Taxis and Ride-Sharing",
                points: [
                    "Use official taxi services.",
                    "Check estimated fares before starting your trip.",
                    "Confirm the destination with the driver.",
                    "Use trusted ride-sharing applications."
                ]
            },
            {
                heading: "Renting a Car",
                points: [
                    "Check international driving permit requirements.",
                    "Understand local traffic rules.",
                    "Review insurance coverage.",
                    "Inspect the car before driving."
                ]
            }
        ],

        quickTips: [
            "Download offline maps.",
            "Learn basic transportation phrases.",
            "Keep emergency transportation contacts."
        ],

        relatedGuides: ["airport", "budget", "travel-safety"]
    },

    {
        id: "accommodation",
        title: "Accommodation Guide",
        image: "images/Accomdation.jpg",
        introduction: "Choosing the right place to stay can make a huge difference in your travel experience. Consider your budget, location, and personal preferences before booking.",

        sections: [
            {
                heading: "Types of Accommodation",
                points: [
                    "Hotels offer comfort and professional services.",
                    "Hostels provide affordable options and often have shared facilities.",
                    "Apartments offer more space and cooking facilities.",
                    "Guesthouses provide a more personal experience."
                ]
            },
            {
                heading: "Choosing the Right Location",
                points: [
                    "Stay near public transportation.",
                    "Consider the distance from tourist attractions.",
                    "Research the neighborhood before booking.",
                    "Check nearby restaurants and supermarkets."
                ]
            },
            {
                heading: "Before Booking",
                points: [
                    "Read recent guest reviews.",
                    "Check cancellation policies.",
                    "Confirm check-in and check-out times.",
                    "Look for additional fees.",
                    "Verify the included amenities."
                ]
            }
        ],

        quickTips: [
            "Prioritize location and safety.",
            "Compare several accommodation options.",
            "Save your reservation confirmation."
        ],

        relatedGuides: ["booking", "budget", "travel-safety"]
    },

    {
        id: "budget",
        title: "Budget Management",
        image: "images/BudgetManagement.png",
        introduction: "Managing your travel budget helps you enjoy your trip without worrying about overspending. A little planning can make your money go further.",

        sections: [
            {
                heading: "Planning Your Budget",
                points: [
                    "Set a total spending limit.",
                    "Estimate transportation and accommodation costs.",
                    "Include food and entertainment expenses.",
                    "Reserve money for emergencies."
                ]
            },
            {
                heading: "Saving Money",
                points: [
                    "Travel during less busy seasons.",
                    "Look for affordable accommodation.",
                    "Use public transportation.",
                    "Choose local restaurants.",
                    "Look for free attractions and activities."
                ]
            },
            {
                heading: "Tracking Expenses",
                points: [
                    "Record your daily spending.",
                    "Separate essential and optional expenses.",
                    "Use budgeting applications.",
                    "Check your remaining budget regularly."
                ]
            }
        ],

        quickTips: [
            "Always keep emergency money.",
            "Avoid unnecessary purchases.",
            "Compare prices before spending."
        ],

        relatedGuides: ["booking", "accommodation", "transportation"]
    },

    {
        id: "travel-safety",
        title: "Travel Safety",
        image: "images/TravelSafety.png",
        introduction: "Staying safe while traveling allows you to enjoy your experience with greater confidence and peace of mind. Preparing ahead can help you avoid common problems.",

        sections: [
            {
                heading: "Protecting Your Belongings",
                points: [
                    "Keep valuables secure.",
                    "Avoid displaying large amounts of cash.",
                    "Use bags with secure zippers.",
                    "Keep copies of important documents."
                ]
            },
            {
                heading: "Avoiding Scams",
                points: [
                    "Be cautious of unexpected offers from strangers.",
                    "Check prices before accepting services.",
                    "Use official taxis and trusted booking platforms.",
                    "Avoid suspicious links and payment requests."
                ]
            },
            {
                heading: "Emergency Preparedness",
                points: [
                    "Know the local emergency numbers.",
                    "Keep emergency contacts available.",
                    "Know the location of nearby hospitals.",
                    "Understand your travel insurance coverage."
                ]
            }
        ],

        quickTips: [
            "Stay aware of your surroundings.",
            "Avoid poorly lit areas at night.",
            "Share your itinerary with someone you trust."
        ],

        relatedGuides: ["solo", "airport", "accommodation"]
    },

    {
        id: "cultural-etiquette",
        title: "Cultural Etiquette",
        image: "images/Cultural.png",
        introduction: "Every destination has its own customs, traditions, and social expectations. Respecting local culture makes your travel experience more meaningful.",

        sections: [
            {
                heading: "Understanding Local Customs",
                points: [
                    "Research local traditions before traveling.",
                    "Learn basic greetings.",
                    "Understand local dining customs.",
                    "Respect religious practices."
                ]
            },
            {
                heading: "Appropriate Behavior",
                points: [
                    "Dress appropriately when visiting cultural and religious sites.",
                    "Ask permission before photographing people.",
                    "Respect personal space.",
                    "Avoid offensive gestures."
                ]
            },
            {
                heading: "Communicating Respectfully",
                points: [
                    "Learn a few basic local phrases.",
                    "Be patient when facing language barriers.",
                    "Respect different opinions and traditions.",
                    "Be polite when asking for help."
                ]
            }
        ],

        quickTips: [
            "Research cultural expectations before departure.",
            "Observe how locals behave.",
            "Be open-minded and respectful."
        ],

        relatedGuides: ["first-time", "solo", "sustainable"]
    },

    {
        id: "solo",
        title: "Solo Travel Guide",
        image: "images/soloTravel.jpg",
        introduction: "Traveling alone gives you the freedom to explore at your own pace, discover new places, and become more independent. Good preparation makes solo travel more enjoyable.",

        sections: [
            {
                heading: "Planning Your Solo Trip",
                points: [
                    "Choose a destination suitable for solo travelers.",
                    "Research transportation and accommodation.",
                    "Plan your main activities.",
                    "Keep emergency contacts available."
                ]
            },
            {
                heading: "Staying Safe Alone",
                points: [
                    "Choose accommodation in safe areas.",
                    "Avoid sharing your live location publicly.",
                    "Keep someone updated about your plans.",
                    "Trust your instincts when situations feel uncomfortable."
                ]
            },
            {
                heading: "Meeting New People",
                points: [
                    "Join group tours and activities.",
                    "Attend cultural events.",
                    "Stay in social hostels if suitable.",
                    "Be cautious when meeting strangers."
                ]
            }
        ],

        quickTips: [
            "Keep digital and physical copies of documents.",
            "Have a backup plan.",
            "Enjoy your independence while staying aware."
        ],

        relatedGuides: ["travel-safety", "cultural-etiquette", "first-time"]
    },

    {
        id: "first-time",
        title: "First-Time Traveler Guide",
        image: "images/FirstTime.png",
        introduction: "Traveling for the first time can feel overwhelming, but a little preparation makes the experience much easier. Knowing what to expect helps you travel with confidence.",

        sections: [
            {
                heading: "Before Your Trip",
                points: [
                    "Check passport validity.",
                    "Research visa requirements.",
                    "Book flights and accommodation.",
                    "Purchase suitable travel insurance.",
                    "Check baggage restrictions."
                ]
            },
            {
                heading: "Packing Essentials",
                points: [
                    "Pack appropriate clothing.",
                    "Bring necessary medications.",
                    "Carry travel documents.",
                    "Prepare chargers and adapters.",
                    "Keep essential items in your carry-on."
                ]
            },
            {
                heading: "At Your Destination",
                points: [
                    "Arrange airport transportation.",
                    "Learn how to access local transportation.",
                    "Prepare suitable payment methods.",
                    "Save your accommodation address.",
                    "Familiarize yourself with the surrounding area."
                ]
            }
        ],

        quickTips: [
            "Don't overpack.",
            "Arrive early at the airport.",
            "Keep important documents accessible.",
            "Leave some flexibility in your itinerary."
        ],

        relatedGuides: ["booking", "airport", "travel-safety"]
    },

    {
        id: "sustainable",
        title: "Sustainable Travel",
        image: "images/SustainableTravel.png",
        introduction: "Sustainable travel means exploring the world while reducing negative environmental and social impacts on the destinations you visit.",

        sections: [
            {
                heading: "Protecting the Environment",
                points: [
                    "Avoid single-use plastics.",
                    "Carry a reusable water bottle.",
                    "Avoid littering.",
                    "Respect wildlife and natural habitats."
                ]
            },
            {
                heading: "Supporting Local Communities",
                points: [
                    "Buy from local businesses.",
                    "Eat at locally owned restaurants.",
                    "Choose locally operated tours.",
                    "Respect local traditions and communities."
                ]
            },
            {
                heading: "Responsible Transportation",
                points: [
                    "Use public transportation when possible.",
                    "Walk or cycle for short distances.",
                    "Consider trains instead of short flights when practical.",
                    "Share transportation when appropriate."
                ]
            }
        ],

        quickTips: [
            "Leave natural places as you found them.",
            "Avoid activities that exploit animals.",
            "Respect local communities and their environment."
        ],

        relatedGuides: ["cultural-etiquette", "transportation", "budget"]
    }
];


let selectedGuide = localStorage.getItem("selectedGuide")  // we get the id of card selected homepage
let guide = travelGuide.find(item => item.id === selectedGuide) // we search for that id in travelGuide array
let guideHeader = document.getElementById("guideHeader")
let guideData = document.getElementById("guideData")
let relatedGuides=document.getElementById("relatedGuides")


function guideRender(){
guideHeader.innerHTML = `
     <img src="${guide.image}" alt="">
     <h1>${guide.title}</h1>
     <p>${guide.introduction}</p>
`;
// map goings through each point and creates an element for it (it creates an array of strings)
//join combines them into one string and inserts the whole thing to the HTML
guide.sections.forEach(section => {
    guideData.innerHTML += `
    <h2>${section.heading}</h2>
    <ul>
    ${section.points.map(point => `<li>${point}</li>`).join("")} 
    </ul>
   `
})

let relatedHTML="";
guide.relatedGuides.forEach(id=>{
    let relatedGuide=travelGuide.find(guide=>guide.id===id);
    if(relatedGuide){
        relatedHTML+=`
        <div class="relatedCard">
        <img src="${relatedGuide.image}" alt="">
        <h3>${relatedGuide.title}</h3>
        <button onclick="openGuide('${relatedGuide.id}')">Explore</button>
        </div>
        `
    }
})

relatedGuides.innerHTML=`
<h2>Related Guides</h2>
  ${relatedHTML}
`
}

function openGuide(guideId){
    localStorage.setItem("selectedGuide",guideId)
    window.location.href="guideDetails.html"
}

guideRender();



