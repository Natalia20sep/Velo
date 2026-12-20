/* Presenta el relato de Bella usando la misma fuente que su ficha. */
(() => {
    const container = document.getElementById("readingText");
    const history = window.personaje?.historia;
    if (!container) return;
    container.replaceChildren();
    if (!history) {
        const message = document.createElement("p");
        message.textContent = "No se conoce información sobre la historia de Bella Duvall.";
        container.append(message);
        return;
    }
    String(history).split(/\n\s*\n/).filter(Boolean).forEach(paragraph => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        container.append(p);
    });
})();
