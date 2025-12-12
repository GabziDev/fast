// Vérifier la préférence de thème de l'utilisateur (clair ou sombre)
const themeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

// Liste des themes
const THEMES = {
    LIGHT: "light",
    DARK: "dark",
    DEFAULT: "default"
};

/**
 * Retourne le theme en fonction du localStorage et de la preference du systeme
 * @returns {"light"|"dark"}
 */
function getCurrentTheme() {
    const storedTheme = localStorage.getItem("theme") || THEMES.DEFAULT;
    if (storedTheme === THEMES.LIGHT || storedTheme === THEMES.DARK) {
        return storedTheme;
    }

    // utiliser preference systeme si default
    return themeMediaQuery.matches ? THEMES.DARK : THEMES.LIGHT;
}

/**
 * Fonction pour appliquer le thème
 */
export function applyTheme() {
    document.body.setAttribute('data-bs-theme', getCurrentTheme());
}

// Appliquer immédiatement
applyTheme();

// Ajouter un écouteur d'événement pour détecter les changements de préférence de thème système
themeMediaQuery.addEventListener('change', applyTheme);