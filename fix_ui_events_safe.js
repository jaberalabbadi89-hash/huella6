const fs = require('fs');

let uiContent = fs.readFileSync('ui.js', 'utf8');

// Remove the previously appended code
const oldCode = `
// Add event listeners for static HTML elements (replacing inline onclicks)
document.getElementById('btn-lang-es')?.addEventListener('click', () => setLanguage('es'));
document.getElementById('btn-lang-ca')?.addEventListener('click', () => setLanguage('ca'));
document.querySelector('.modal-close')?.addEventListener('click', () => closeModal());

// Add event listeners for Bento Cards
for (let i = 1; i <= 10; i++) {
    const idNum = String(i).padStart(2, '0');
    document.getElementById('card-btn-' + idNum)?.addEventListener('click', () => viewFicha('OA-' + idNum));
}

// Ensure initial language is set
setLanguage(AHCState.currentLanguage);
`;

uiContent = uiContent.replace(oldCode.trim(), '');

// Now append it safely
const newCode = `
document.addEventListener('DOMContentLoaded', () => {
    // Add event listeners for static HTML elements (replacing inline onclicks)
    const btnEs = document.getElementById('btn-lang-es');
    if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
    
    const btnCa = document.getElementById('btn-lang-ca');
    if (btnCa) btnCa.addEventListener('click', () => setLanguage('ca'));
    
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal());

    // Add event listeners for Bento Cards
    for (let i = 1; i <= 10; i++) {
        const idNum = String(i).padStart(2, '0');
        const cardBtn = document.getElementById('card-btn-' + idNum);
        if (cardBtn) {
            cardBtn.addEventListener('click', () => viewFicha('OA-' + idNum));
        }
    }
});
`;

uiContent += '\n' + newCode;
fs.writeFileSync('ui.js', uiContent, 'utf8');
console.log("Safe DOMContentLoaded added to ui.js");
