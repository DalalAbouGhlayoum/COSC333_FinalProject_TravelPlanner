const languages = {

    italian: {
        name: "Italian",
        flag: "🇮🇹",
        country: "Italy",
        description: "Learn the essentials for exploring Italy, ordering delicious food, and communicating with locals.",
        phrases: [
            ["Greetings", "Hello", "Ciao", "Chow"],
            ["Greetings", "Good morning", "Buongiorno", "Bwon-jor-no"],
            ["Greetings", "Good evening", "Buonasera", "Bwon-a-seh-ra"],
            ["Greetings", "Goodbye", "Arrivederci", "Ah-ree-veh-der-chee"],
            ["Basics", "Please", "Per favore", "Per fa-vo-re"],
            ["Basics", "Thank you", "Grazie", "Gra-tsyeh"],
            ["Basics", "Yes", "Sì", "See"],
            ["Basics", "No", "No", "No"],
            ["Restaurant", "Water", "Acqua", "Ah-kwah"],
            ["Restaurant", "The menu, please", "Il menù, per favore", "Eel meh-noo per fa-vo-re"],
            ["Restaurant", "The bill, please", "Il conto, per favore", "Eel kon-to per fa-vo-re"],
            ["Restaurant", "Delicious", "Delizioso", "Deh-lee-tsyoh-zo"],
            ["Shopping", "How much is this?", "Quanto costa?", "Kwan-to kos-ta"],
            ["Shopping", "Too expensive", "Troppo caro", "Trop-po kah-ro"],
            ["Transport", "Where is the station?", "Dov'è la stazione?", "Doh-veh lah stat-tsyoh-neh"],
            ["Transport", "Taxi", "Taxi", "Tak-see"],
            ["Hotel", "I have a reservation", "Ho una prenotazione", "Oh oo-nah preh-no-tat-syo-neh"],
            ["Hotel", "Where is my room?", "Dov'è la mia camera?", "Doh-veh lah mee-ah kah-meh-rah"],
            ["Emergency", "Help!", "Aiuto!", "Ah-yoo-to"],
            ["Emergency", "I need a doctor", "Ho bisogno di un medico", "Oh bee-zon-yo dee oon meh-dee-ko"]
        ]
    },

    french: {
        name: "French",
        flag: "🇫🇷",
        country: "France",
        description: "A few French expressions can make your Parisian adventures and French experiences even better.",
        phrases: [
            ["Greetings", "Hello", "Bonjour", "Bon-zhoor"],
            ["Greetings", "Good evening", "Bonsoir", "Bon-swahr"],
            ["Greetings", "Goodbye", "Au revoir", "Oh ruh-vwahr"],
            ["Greetings", "Good night", "Bonne nuit", "Bon nwee"],
            ["Basics", "Please", "S'il vous plaît", "Seel voo pleh"],
            ["Basics", "Thank you", "Merci", "Mehr-see"],
            ["Basics", "Yes", "Oui", "Wee"],
            ["Basics", "No", "Non", "Nohn"],
            ["Restaurant", "Water", "Eau", "Oh"],
            ["Restaurant", "The menu, please", "La carte, s'il vous plaît", "Lah kart seel voo pleh"],
            ["Restaurant", "The bill, please", "L'addition, s'il vous plaît", "Lah-dee-syon seel voo pleh"],
            ["Restaurant", "Delicious", "Délicieux", "Deh-lee-syuh"],
            ["Shopping", "How much is this?", "Combien ça coûte ?", "Kom-byen sah koot"],
            ["Shopping", "Too expensive", "Trop cher", "Troh shair"],
            ["Transport", "Where is the station?", "Où est la gare ?", "Oo eh lah gar"],
            ["Transport", "Where is the airport?", "Où est l'aéroport ?", "Oo eh lah-eh-ro-por"],
            ["Hotel", "I have a reservation", "J'ai une réservation", "Zhay oon reh-zehr-vah-syon"],
            ["Hotel", "My room", "Ma chambre", "Mah shahm-bruh"],
            ["Emergency", "Help!", "Au secours !", "Oh suh-koor"],
            ["Emergency", "I need a doctor", "J'ai besoin d'un médecin", "Zhay buh-zwan dun med-san"]
        ]
    },

    greek: {
        name: "Greek",
        flag: "🇬🇷",
        country: "Greece",
        description: "Discover useful Greek words for visiting the islands, exploring historic sites, and enjoying local food.",
        phrases: [
            ["Greetings", "Hello", "Γεια σας", "Yah sas"],
            ["Greetings", "Good morning", "Καλημέρα", "Kah-lee-MEH-rah"],
            ["Greetings", "Good evening", "Καλησπέρα", "Kah-lee-SPEH-rah"],
            ["Greetings", "Goodbye", "Αντίο", "An-DEE-oh"],
            ["Basics", "Please", "Παρακαλώ", "Pah-rah-kah-LOH"],
            ["Basics", "Thank you", "Ευχαριστώ", "Ef-khah-ree-STOH"],
            ["Basics", "Yes", "Ναι", "Neh"],
            ["Basics", "No", "Όχι", "OH-khee"],
            ["Restaurant", "Water", "Νερό", "Neh-ROH"],
            ["Restaurant", "The menu, please", "Το μενού, παρακαλώ", "To meh-NOO pah-rah-kah-LOH"],
            ["Restaurant", "The bill, please", "Το λογαριασμό, παρακαλώ", "To lo-yah-ree-ahz-MOH pah-rah-kah-LOH"],
            ["Restaurant", "Delicious", "Νόστιμο", "NOH-stee-moh"],
            ["Shopping", "How much is this?", "Πόσο κάνει αυτό;", "POH-so KAH-nee af-TOH"],
            ["Shopping", "Expensive", "Ακριβό", "Ah-kree-VOH"],
            ["Transport", "Where is the station?", "Πού είναι ο σταθμός;", "Poo EE-neh oh stahth-MOHS"],
            ["Transport", "Where is the airport?", "Πού είναι το αεροδρόμιο;", "Poo EE-neh toh ah-eh-roh-DROH-mee-oh"],
            ["Hotel", "I have a reservation", "Έχω κράτηση", "EH-kho KRAH-tee-see"],
            ["Hotel", "Room", "Δωμάτιο", "Thoh-MAH-tee-oh"],
            ["Emergency", "Help!", "Βοήθεια!", "Voh-EE-thee-ah"],
            ["Emergency", "I need a doctor", "Χρειάζομαι γιατρό", "Khree-AH-zoh-meh yah-TROH"]
        ]
    },

    turkish: {
        name: "Turkish",
        flag: "🇹🇷",
        country: "Turkey",
        description: "Learn everyday Turkish expressions for exploring cities, markets, restaurants, and beautiful destinations.",
        phrases: [
            ["Greetings", "Hello", "Merhaba", "Mehr-hah-bah"],
            ["Greetings", "Good morning", "Günaydın", "Goo-nai-duhn"],
            ["Greetings", "Good evening", "İyi akşamlar", "Ee-yee ak-sham-lar"],
            ["Greetings", "Goodbye", "Hoşça kal", "Hosh-cha kal"],
            ["Basics", "Please", "Lütfen", "Loot-fen"],
            ["Basics", "Thank you", "Teşekkür ederim", "Teh-shek-koor eh-deh-reem"],
            ["Basics", "Yes", "Evet", "Eh-vet"],
            ["Basics", "No", "Hayır", "Hai-uhr"],
            ["Restaurant", "Water", "Su", "Soo"],
            ["Restaurant", "The menu, please", "Menü, lütfen", "Meh-noo loot-fen"],
            ["Restaurant", "The bill, please", "Hesap, lütfen", "Heh-sap loot-fen"],
            ["Restaurant", "Delicious", "Lezzetli", "Lez-zet-lee"],
            ["Shopping", "How much is this?", "Bu ne kadar?", "Boo neh kah-dar"],
            ["Shopping", "Too expensive", "Çok pahalı", "Chok pah-hah-luh"],
            ["Transport", "Where is the station?", "İstasyon nerede?", "Ees-tas-yon neh-reh-deh"],
            ["Transport", "Where is the airport?", "Havalimanı nerede?", "Hah-vah-lee-mah-nuh neh-reh-deh"],
            ["Hotel", "I have a reservation", "Rezervasyonum var", "Reh-zehr-vahs-yo-noom var"],
            ["Hotel", "Room", "Oda", "Oh-dah"],
            ["Emergency", "Help!", "Yardım!", "Yar-duhm"],
            ["Emergency", "I need a doctor", "Doktora ihtiyacım var", "Dok-toh-rah eeh-tee-yah-juhm var"]
        ]
    },

    spanish: {
        name: "Spanish",
        flag: "🇪🇸",
        country: "Spain",
        description: "Get ready to explore Spain with useful Spanish expressions for everyday situations.",
        phrases: [
            ["Greetings", "Hello", "Hola", "Oh-lah"],
            ["Greetings", "Good morning", "Buenos días", "Bweh-nos dee-as"],
            ["Greetings", "Good evening", "Buenas tardes", "Bweh-nas tar-des"],
            ["Greetings", "Goodbye", "Adiós", "Ah-dee-os"],
            ["Basics", "Please", "Por favor", "Por fah-vor"],
            ["Basics", "Thank you", "Gracias", "Grah-see-as"],
            ["Basics", "Yes", "Sí", "See"],
            ["Basics", "No", "No", "No"],
            ["Restaurant", "Water", "Agua", "Ah-gwah"],
            ["Restaurant", "The menu, please", "El menú, por favor", "El meh-noo por fah-vor"],
            ["Restaurant", "The bill, please", "La cuenta, por favor", "Lah kwen-tah por fah-vor"],
            ["Restaurant", "Delicious", "Delicioso", "Deh-lee-see-oh-so"],
            ["Shopping", "How much is this?", "¿Cuánto cuesta esto?", "Kwan-to kwes-tah es-to"],
            ["Shopping", "Too expensive", "Demasiado caro", "Deh-mah-see-ah-do kah-ro"],
            ["Transport", "Where is the station?", "¿Dónde está la estación?", "Don-deh es-tah lah es-tah-syon"],
            ["Transport", "Where is the airport?", "¿Dónde está el aeropuerto?", "Don-deh es-tah el ah-eh-ro-pwer-to"],
            ["Hotel", "I have a reservation", "Tengo una reserva", "Ten-go oo-nah reh-ser-vah"],
            ["Hotel", "Room", "Habitación", "Ah-bee-tah-syon"],
            ["Emergency", "Help!", "¡Ayuda!", "Ah-yoo-dah"],
            ["Emergency", "I need a doctor", "Necesito un médico", "Neh-seh-see-to oon meh-dee-ko"]
        ]
    },

    arabic: {
        name: "Arabic",
        flag: "AR",
        country: "Egypt, UAE & Saudi Arabia",
        description: "Useful Arabic expressions for travelers visiting Arabic-speaking destinations. Local dialects can differ.",
        phrases: [
            ["Greetings", "Hello", "مرحبا", "Mar-ha-ban"],
            ["Greetings", "Good morning", "صباح الخير", "Sa-bah al-khair"],
            ["Greetings", "Good evening", "مساء الخير", "Ma-saa al-khair"],
            ["Greetings", "Goodbye", "مع السلامة", "Ma'a as-salaama"],
            ["Basics", "Please", "من فضلك", "Min fadlak"],
            ["Basics", "Thank you", "شكراً", "Shukran"],
            ["Basics", "Yes", "نعم", "Na'am"],
            ["Basics", "No", "لا", "La"],
            ["Restaurant", "Water", "ماء", "Maa"],
            ["Restaurant", "The menu, please", "قائمة الطعام من فضلك", "Qaa'imat at-ta'aam min fadlak"],
            ["Restaurant", "The bill, please", "الحساب من فضلك", "Al-hisaab min fadlak"],
            ["Restaurant", "Delicious", "لذيذ", "Ladheedh"],
            ["Shopping", "How much is this?", "بكم هذا؟", "Bikam haadha?"],
            ["Shopping", "Expensive", "غالي", "Ghaali"],
            ["Transport", "Where is the airport?", "أين المطار؟", "Ayna al-mataar?"],
            ["Transport", "Where is the station?", "أين المحطة؟", "Ayna al-mahattah?"],
            ["Hotel", "I have a reservation", "لدي حجز", "Ladayya hajz"],
            ["Hotel", "Room", "غرفة", "Ghurfah"],
            ["Emergency", "Help!", "النجدة!", "An-najdah!"],
            ["Emergency", "I need a doctor", "أحتاج إلى طبيب", "Ahtaaj ila tabib"]
        ]
    },

    swedish: {
        name: "Swedish",
        flag: "🇸🇪",
        country: "Sweden",
        description: "Explore Sweden with simple Swedish expressions for daily conversations and travel.",
        phrases: [
            ["Greetings", "Hello", "Hej", "Hey"],
            ["Greetings", "Good morning", "God morgon", "Good mor-ron"],
            ["Greetings", "Good evening", "God kväll", "Good kvell"],
            ["Greetings", "Goodbye", "Hejdå", "Hey-doh"],
            ["Basics", "Please", "Snälla", "Snell-ah"],
            ["Basics", "Thank you", "Tack", "Tack"],
            ["Basics", "Yes", "Ja", "Yah"],
            ["Basics", "No", "Nej", "Nay"],
            ["Restaurant", "Water", "Vatten", "Vat-ten"],
            ["Restaurant", "The menu, please", "Menyn, tack", "Meh-noon tack"],
            ["Restaurant", "The bill, please", "Notan, tack", "No-tan tack"],
            ["Restaurant", "Delicious", "Jättegott", "Yett-eh-gott"],
            ["Shopping", "How much is this?", "Hur mycket kostar det här?", "Hoor myck-et kos-tar deh hair"],
            ["Shopping", "Expensive", "Dyrt", "Deert"],
            ["Transport", "Where is the station?", "Var ligger stationen?", "Var lig-er stat-sho-nen"],
            ["Transport", "Where is the airport?", "Var ligger flygplatsen?", "Var lig-er fleeg-plat-sen"],
            ["Hotel", "I have a reservation", "Jag har en bokning", "Yah har en book-ning"],
            ["Hotel", "Room", "Rum", "Room"],
            ["Emergency", "Help!", "Hjälp!", "Yelp"],
            ["Emergency", "I need a doctor", "Jag behöver en läkare", "Yah beh-hoo-ver en leh-kah-reh"]
        ]
    },

    indonesian: {
        name: "Indonesian",
        flag: "🇮🇩",
        country: "Bali",
        description: "Learn friendly Indonesian expressions to help you explore Bali and communicate with locals.",
        phrases: [
            ["Greetings", "Hello", "Halo", "Ha-lo"],
            ["Greetings", "Good morning", "Selamat pagi", "Seh-lah-mat pah-gee"],
            ["Greetings", "Good afternoon", "Selamat siang", "Seh-lah-mat see-ang"],
            ["Greetings", "Goodbye", "Sampai jumpa", "Sam-pai joom-pah"],
            ["Basics", "Please", "Tolong", "To-long"],
            ["Basics", "Thank you", "Terima kasih", "Teh-ree-mah kah-see"],
            ["Basics", "Yes", "Ya", "Yah"],
            ["Basics", "No", "Tidak", "Tee-dak"],
            ["Restaurant", "Water", "Air", "Ah-eer"],
            ["Restaurant", "The menu, please", "Menunya, tolong", "Meh-noo-nyah to-long"],
            ["Restaurant", "The bill, please", "Minta bon, ya", "Meen-tah bon yah"],
            ["Restaurant", "Delicious", "Enak", "Eh-nak"],
            ["Shopping", "How much is this?", "Berapa harganya?", "Beh-rah-pah har-gah-nyah"],
            ["Shopping", "Too expensive", "Terlalu mahal", "Ter-lah-loo mah-hal"],
            ["Transport", "Where is the airport?", "Di mana bandara?", "Dee mah-nah ban-dah-rah"],
            ["Transport", "Where is the bus station?", "Di mana terminal bus?", "Dee mah-nah ter-mee-nal boos"],
            ["Hotel", "I have a reservation", "Saya punya reservasi", "Sah-yah poon-yah reh-ser-vah-see"],
            ["Hotel", "Room", "Kamar", "Kah-mar"],
            ["Emergency", "Help!", "Tolong!", "To-long"],
            ["Emergency", "I need a doctor", "Saya butuh dokter", "Sah-yah boo-tooh dok-ter"]
        ]
    },

    sinhala: {
        name: "Sinhala",
        flag: "🇱🇰",
        country: "Sri Lanka",
        description: "Discover basic Sinhala words and phrases for a more welcoming experience in Sri Lanka.",
        phrases: [
            ["Greetings", "Hello", "ආයුබෝවන්", "Ayubowan"],
            ["Greetings", "Good morning", "සුභ උදෑසනක්", "Subha udhaesanak"],
            ["Greetings", "Good evening", "සුභ සන්ධ්‍යාවක්", "Subha sandhyawak"],
            ["Greetings", "Goodbye", "ගිහින් එන්නම්", "Gihin ennam"],
            ["Basics", "Please", "කරුණාකර", "Karunakara"],
            ["Basics", "Thank you", "ස්තුතියි", "Sthuthi"],
            ["Basics", "Yes", "ඔව්", "Ow"],
            ["Basics", "No", "නැහැ", "Naeh"],
            ["Restaurant", "Water", "වතුර", "Wathura"],
            ["Restaurant", "Food", "කෑම", "Kaema"],
            ["Restaurant", "The bill, please", "බිල දෙන්න", "Bila denna"],
            ["Restaurant", "Delicious", "රසයි", "Rasai"],
            ["Shopping", "How much?", "කීයද?", "Keeyada?"],
            ["Shopping", "Expensive", "මිල වැඩියි", "Mila wadiyi"],
            ["Transport", "Where is the bus stop?", "බස් නැවතුම කොහෙද?", "Bus naewathuma koheda?"],
            ["Transport", "Where is the train station?", "දුම්රිය ස්ථානය කොහෙද?", "Dumriya sthanaya koheda?"],
            ["Hotel", "Room", "කාමරය", "Kamaraya"],
            ["Hotel", "I have a reservation", "මට වෙන් කිරීමක් තියෙනවා", "Mata wen kirimak thiyenawa"],
            ["Emergency", "Help!", "උදව් කරන්න!", "Udaw karanna!"],
            ["Emergency", "I need a doctor", "මට වෛද්‍යවරයෙක් අවශ්‍යයි", "Mata waidhyawarayek awashyai"]
        ]
    },

    dhivehi: {
        name: "Dhivehi",
        flag: "🇲🇻",
        country: "Maldives",
        description: "Learn a few useful Dhivehi expressions before enjoying the islands and beaches of the Maldives.",
        phrases: [
            ["Greetings", "Hello", "އައްސަލާމު އަލައިކުމް", "Assalaamu alaikum"],
            ["Greetings", "How are you?", "ހާލު ކިހިނެއް؟", "Haalu kihineh?"],
            ["Greetings", "Goodbye", "ދުވަހެއް ފުރިހަމަ", "Dhuvaheh furihama"],
            ["Basics", "Thank you", "ޝުކުރިއްޔާ", "Shukuriyyaa"],
            ["Basics", "Yes", "އާނ", "Aan"],
            ["Basics", "No", "ނޫން", "Noon"],
            ["Basics", "Please", "އަދި އެދެން", "Adhi edhen"],
            ["Restaurant", "Water", "ފެން", "Fen"],
            ["Restaurant", "Food", "ކެއުން", "Keun"],
            ["Restaurant", "Delicious", "ރަހަވެރި", "Rahaveri"],
            ["Shopping", "How much?", "ކިހާ އަގެއް؟", "Kihaa ageh?"],
            ["Shopping", "Money", "ފައިސާ", "Faisaa"],
            ["Transport", "Airport", "އެއަރޕޯޓް", "Airport"],
            ["Transport", "Boat", "ދޯނި", "Dhoani"],
            ["Transport", "Where?", "ކޮބާ؟", "Kobaa?"],
            ["Hotel", "Room", "ކޮޓަރި", "Kotari"],
            ["Hotel", "Hotel", "ހޮޓާ", "Hotel"],
            ["Emergency", "Help!", "އެހީ!", "Ehee!"],
            ["Emergency", "Doctor", "ޑޮކްޓަރ", "Doctor"],
            ["Emergency", "Hospital", "ހޮސްޕިޓަލް", "Hospital"]
        ]
    }

};


const languageGrid = document.getElementById("languageGrid");
const dictionarySection = document.getElementById("dictionarySection");
const phraseGrid = document.getElementById("phraseGrid");
const categoryContainer = document.getElementById("categoryContainer");

const phraseSearch = document.getElementById("phraseSearch");
const noResults = document.getElementById("noResults");

let currentLanguage = null;
let currentCategory = "All";


Object.entries(languages).forEach(([key, language]) => {

    const card = document.createElement("div");

    card.className = "language-card";

    card.innerHTML = `
        <span class="flag">${language.flag}</span>
        <h3>${language.name}</h3>
        <p>${language.country}</p>
        <span class="learn-more">Explore phrases →</span>
    `;

    card.addEventListener("click", () => {
        openDictionary(key);
    });

    languageGrid.appendChild(card);

});


function openDictionary(key) {

    currentLanguage = key;
    currentCategory = "All";

    const language = languages[key];

    document.getElementById("selectedLanguage").textContent =
        `${language.flag} ${language.name}`;

    document.getElementById("dictionaryTitle").textContent =
        `${language.flag} ${language.name} Travel Dictionary`;

    document.getElementById("dictionaryDescription").textContent =
        language.description;

    phraseSearch.value = "";

    createCategories();
    displayPhrases();

    dictionarySection.classList.add("active");

    dictionarySection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function createCategories() {

    const language = languages[currentLanguage];

    const categories = [
        "All",
        ...new Set(language.phrases.map(phrase => phrase[0]))
    ];

    categoryContainer.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.className = "category-button";

        if (category === currentCategory) {
            button.classList.add("active");
        }

        button.textContent =
            category === "All" ? "🌍 All Phrases" : category;

        button.addEventListener("click", () => {

            currentCategory = category;

            createCategories();
            displayPhrases();

        });

        categoryContainer.appendChild(button);

    });

}


function displayPhrases() {

    const language = languages[currentLanguage];

    const searchWord = phraseSearch.value.toLowerCase().trim();

    phraseGrid.innerHTML = "";

    const filteredPhrases = language.phrases.filter(phrase => {

        const category = phrase[0];
        const english = phrase[1].toLowerCase();
        const translation = phrase[2].toLowerCase();
        const pronunciation = phrase[3].toLowerCase();

        const matchesCategory =
            currentCategory === "All" ||
            category === currentCategory;

        const matchesSearch =
            english.includes(searchWord) ||
            translation.includes(searchWord) ||
            pronunciation.includes(searchWord) ||
            category.toLowerCase().includes(searchWord);

        return matchesCategory && matchesSearch;

    });


    filteredPhrases.forEach(phrase => {

        const [category, english, translation, pronunciation] = phrase;

        const card = document.createElement("div");

        card.className = "phrase-card";

        card.innerHTML = `
            <p class="english">English: ${english}</p>

            <h3 class="translation">${translation}</h3>

            <p class="pronunciation">
                Pronunciation: ${pronunciation}
            </p>

            <span class="phrase-category">${category}</span>
        `;

        phraseGrid.appendChild(card);

    });


    noResults.style.display =
        filteredPhrases.length === 0 ? "block" : "none";

}


phraseSearch.addEventListener("input", displayPhrases);


document.getElementById("clearSearch").addEventListener("click", () => {

    phraseSearch.value = "";

    displayPhrases();

});


document.getElementById("backButton").addEventListener("click", () => {

    dictionarySection.classList.remove("active");

    currentLanguage = null;

    document.getElementById("languages").scrollIntoView({
        behavior: "smooth"
    });

});
