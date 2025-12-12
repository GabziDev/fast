import { applyTheme } from "./theme.js";
import { showAlert } from "./ui/alerts.js";

const cardSizeSettings = document.querySelector("#card-size-settings");

/**
 * Fonction qui initialise la page des paramètres
 */
function initialize() {
    if (localStorage.getItem("application-disposition") === "cards") {
        cardSizeSettings.classList.remove("d-none");
    }
}

/**
 * 
 * @param {string} selector 
 * @param {string} localStorageKey 
 * @param {function} callback Optionnel
 * @returns 
 */
function handleSelectChange(selector, localStorageKey, callback) {
    const select = document.querySelector(selector);
    if (!select) return;

    // Appliquer la valeur sauvegarder
    const savedValue = localStorage.getItem(localStorageKey);
    if (savedValue)
        select.value = savedValue;

    // Listener pour sauvegarder les changements
    select.addEventListener("change", (e) => {
        const value = e.target.value;
        localStorage.setItem(localStorageKey, value);

        // Callback
        if (callback) callback(value);

        showAlert("Vos paramètres ont été sauvegardés et appliqués avec succès !", "success");
    });
}

// Init
initialize();
handleSelectChange("#apps-disposition", "application-disposition", (value) => {
    if (value === "cards") {
        cardSizeSettings.classList.remove("d-none");
    } else {
        cardSizeSettings.classList.add("d-none");
    }
});
handleSelectChange("#apps-sort", "application-sort");
handleSelectChange("#card-size-select", "cards-size");
handleSelectChange("#theme-select", "theme", applyTheme);
handleSelectChange("#install-button-select", "install-button");