const searchInput = document.getElementById("search-input");
const settingsSection = document.getElementById("settings");
const appsContainer = document.getElementById("applications-container");
const appDetail = document.getElementById("application-detail");
const welcomeAlert = document.getElementById("welcome-alert");

/**
 * Fonction qui affiche la section des paramètres
 * @param {boolean} state 
 */
function displaySettings(state) {
    settingsSection.classList.toggle("d-none", !state);
    appsContainer.classList.toggle("d-none", state);
    appDetail.classList.toggle("d-none", state);
    searchInput.disabled = state;
    welcomeAlert.classList.toggle("d-none", state);
}

// Mapping des touches vers les actions
const keyActions = {
    a: () => window.open("http://corundum.gitbook.io/quick", "_blank"),
    g: () => window.open("https://github.com/CorundumProject", "_blank"),
    d: () => window.open("https://discord.gg/2zX67vqh6b", "_blank"),
    p: () => displaySettings(true)
};

/**
 * Gestion des événements clavier
 * @param {*} event 
 */
function handleKeyPress(event) {
    const key = event.key.toLowerCase();
    if (keyActions[key]) {
        keyActions[key]();
    }
}

/**
 * Activer/Désactiver les événements clavier
 * @param {boolean} enable 
 */
function toggleKeyListeners(enable = true) {
    if (enable)
        document.addEventListener("keydown", handleKeyPress);
    else
        document.removeEventListener("keydown", handleKeyPress);
}

// Écoute des événements de la barre de recherche
searchInput.addEventListener("focus", () => toggleKeyListeners(false));
searchInput.addEventListener("blur", () => toggleKeyListeners(true));


// Activation initiale des écouteurs de touches
toggleKeyListeners();