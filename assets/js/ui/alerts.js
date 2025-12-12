/**
 * 
 * @param {string} message 
 * @param {"success"|"danger"|"warning"|"info"} type
 */
export function showAlert(message, type = "info") {
    if (!["success", "danger", "warning", "info"].includes(type)) type = "info";

    const container = document.querySelector(".alertsContainer");
    if (!container) return;

    const alert = document.createElement("div");
    alert.className = `alert ${type}`;

    const p = document.createElement("p");
    p.textContent = message;

    const button = document.createElement("button");
    button.innerHTML = "<i class='bi bi-x-lg'></i>";

    alert.append(p, button);

    // Supprimer une alerte
    const removeAlert = (element) => {
        element.classList.add("fade-out");
        setTimeout(() => alert.remove(), 300);
    };

    button.addEventListener("click", () => removeAlert(alert));

    container.append(alert);

    // Supprimer l'alerte après 5s
    setTimeout(() => removeAlert(alert), 50000000);
}