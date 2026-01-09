document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('selectorInput');
    const btn = document.getElementById('applyBtn');
    const status = document.getElementById('status');

    // 1. Cargar el último selector guardado si existe
    chrome.storage.local.get(['savedSelector'], (result) => {
        if (result.savedSelector) {
            input.value = result.savedSelector;
        }
    });

    // 2. Al hacer clic en el botón
    btn.addEventListener('click', () => {
        const selector = input.value.trim();

        if (selector) {
            // Guardamos en memoria local
            chrome.storage.local.set({ savedSelector: selector });

            // Enviamos el mensaje a la pestaña activa (WhatsApp)
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs[0]) {
                    chrome.tabs.sendMessage(tabs[0].id, { 
                        action: "updateSelector", 
                        selector: selector 
                    });
                    
                    // Mostrar mensaje de éxito
                    status.style.display = 'block';
                    setTimeout(() => status.style.display = 'none', 2000);
                }
            });
        }
    });
});