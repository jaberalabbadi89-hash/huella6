const fs = require('fs');

let uiContent = fs.readFileSync('ui.js', 'utf8');

const eventListenersCode = `
    // Add event listeners for static HTML elements (replacing inline onclicks)
    document.getElementById('btn-lang-es')?.addEventListener('click', () => setLanguage('es'));
    document.getElementById('btn-lang-ca')?.addEventListener('click', () => setLanguage('ca'));
    document.querySelector('.modal-close')?.addEventListener('click', () => closeModal());
    
    // Add event listeners for Bento Cards
    for (let i = 1; i <= 10; i++) {
        const idNum = String(i).padStart(2, '0');
        document.getElementById('card-btn-' + idNum)?.addEventListener('click', () => viewFicha('OA-' + idNum));
    }
`;

// Insert the code right after setLanguage(AHCState.currentLanguage);
uiContent = uiContent.replace(
    "setLanguage(AHCState.currentLanguage);", 
    "setLanguage(AHCState.currentLanguage);\n" + eventListenersCode
);

fs.writeFileSync('ui.js', uiContent, 'utf8');
console.log("Event listeners added to ui.js");
