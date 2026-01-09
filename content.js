let currentInterval = null;
let currentSelector = "";

// Función que aplica la clase
function applyBlurLoop() {
    if (!currentSelector) return;

    try {
        const element = document.querySelector(currentSelector);
        if (element && !element.classList.contains('wa-blur-target')) {
            element.classList.add('wa-blur-target');
            console.log("Blur aplicado a:", currentSelector);
        }
    } catch (e) {
        // Ignorar errores si el selector es inválido mientras escribes
    }
}

// Escuchar mensajes desde el Popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "updateSelector") {
        // Limpiamos cualquier rastro anterior si cambiamos el selector
        if (currentSelector) {
             const oldEl = document.querySelector(currentSelector);
             if(oldEl) oldEl.classList.remove('wa-blur-target');
        }

        currentSelector = request.selector;
        
        // Reiniciamos el intervalo
        if (currentInterval) clearInterval(currentInterval);
        currentInterval = setInterval(applyBlurLoop, 1000);
    }
});

// Al recargar la página, ver si hay algo guardado en memoria
chrome.storage.local.get(['savedSelector'], (result) => {
    if (result.savedSelector) {
        currentSelector = result.savedSelector;
        currentInterval = setInterval(applyBlurLoop, 1000);
    }
});