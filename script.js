
/* FORTUNE COLLECTION */

const fortunes = {

    en: [
        "Something wonderful is waiting around the corner.",
        "Your curiosity will take you somewhere beautiful.",
        "Small steps will lead to extraordinary things.",
        "A new opportunity is closer than you think.",
        "This is your year to bloom.",
        "Trust the timing of your own journey.",
        "Your next chapter will be full of surprises.",
        "Make room for the unexpected.",
        "Good things grow with patience.",
        "Your dreams deserve a chance."
    ],

    it: [
        "Le cose belle ti aspettano dietro l'angolo.",
        "La tua curiosità ti porterà lontano.",
        "I piccoli passi conducono a grandi cose.",
        "Una nuova opportunità è più vicina di quanto pensi.",
        "Questo è il tuo anno per fiorire.",
        "Abbi fiducia nel tuo percorso.",
        "Il prossimo capitolo sarà pieno di sorprese.",
        "Lascia spazio all'imprevisto.",
        "Le cose belle crescono con pazienza.",
        "I tuoi sogni meritano una possibilità."
    ],

    fr: [
        "De belles choses t'attendent au détour du chemin.",
        "Ta curiosité te mènera vers de nouveaux horizons.",
        "Les petits pas mènent aux grandes choses.",
        "Une nouvelle opportunité approche.",
        "Cette année, laisse-toi fleurir.",
        "Fais confiance à ton propre chemin.",
        "Un nouveau chapitre plein de surprises commence.",
        "Laisse une place à l'imprévu.",
        "Les belles choses demandent de la patience.",
        "Tes rêves méritent une chance."
    ],

    de: [
        "Etwas Wunderbares wartet auf dich.",
        "Deine Neugier wird dich weit bringen.",
        "Kleine Schritte führen zu großen Dingen.",
        "Eine neue Gelegenheit wartet auf dich.",
        "Dies ist dein Jahr zum Aufblühen.",
        "Vertraue deinem eigenen Weg.",
        "Ein neues Kapitel voller Überraschungen beginnt.",
        "Lass Platz für das Unerwartete.",
        "Schöne Dinge brauchen Geduld.",
        "Deine Träume verdienen eine Chance."
    ],
    
    es: [
    "Algo maravilloso te espera a la vuelta de la esquina.",
    "Tu curiosidad te llevará a lugares hermosos.",
    "Los pequeños pasos te conducirán a grandes cosas.",
    "Una nueva oportunidad está más cerca de lo que piensas.",
    "Este es tu año para florecer.",
    "Confía en el momento perfecto de tu propio camino.",
    "Tu próximo capítulo estará lleno de sorpresas.",
    "Deja espacio para lo inesperado.",
    "Las cosas buenas crecen con paciencia.",
    "Tus sueños merecen una oportunidad."
]
};


/* LANGUAGE NAMES */

const languageNames = {
    en: "English",
    it: "Italiano",
    fr: "Français",
    de: "Deutsch",
    es: "Español"
};


/* HTML ELEMENTS */

const cookie = document.getElementById("cookie");
const hint = document.getElementById("hint");

const fortuneCard = document.getElementById("fortuneCard");
const fortuneText = document.getElementById("fortuneText");
const fortuneLanguage = document.getElementById("fortuneLanguage");

const language = document.getElementById("language");

const openButton = document.getElementById("openButton");
const againButton = document.getElementById("againButton");
const copyButton = document.getElementById("copyButton");


/* CURRENT FORTUNE */

let currentFortune = "";
let lastFortune = "";


/* OPEN COOKIE */

function openCookie() {

    const selectedLanguage = language.value;
    const availableFortunes = fortunes[selectedLanguage];

    let newFortune;

    do {
        newFortune = availableFortunes[
            Math.floor(Math.random() * availableFortunes.length)
        ];

    } while (
        availableFortunes.length > 1 &&
        newFortune === lastFortune
    );

    lastFortune = newFortune;
    currentFortune = newFortune;

    cookie.classList.add("opened");

    hint.textContent = "Your little surprise has arrived! ♡";

    fortuneText.textContent = newFortune;

    fortuneLanguage.textContent =
        languageNames[selectedLanguage];

    fortuneCard.classList.remove("visible");

    setTimeout(() => {
        fortuneCard.classList.add("visible");
    }, 350);

    openButton.hidden = true;
    againButton.hidden = false;
    copyButton.hidden = false;

}


/* RESET COOKIE */

function resetCookie() {

    cookie.classList.remove("opened");

    fortuneCard.classList.remove("visible");

    hint.textContent = "Your fortune is waiting...";

    openButton.hidden = false;
    againButton.hidden = true;
    copyButton.hidden = true;

    currentFortune = "";
    lastFortune = "";

}


/* BUTTON EVENTS */

openButton.addEventListener("click", openCookie);


againButton.addEventListener("click", () => {

    resetCookie();

    setTimeout(openCookie, 400);

});


language.addEventListener("change", resetCookie);


/* COPY FORTUNE */

copyButton.addEventListener("click", async () => {

    const text = `${currentFortune} ♡`;

    try {

        await navigator.clipboard.writeText(text);

        copyButton.textContent = "Copied! ♡";

    } catch {

        copyButton.textContent = "Copy unavailable";

    }

});

