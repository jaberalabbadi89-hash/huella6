const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Restore language buttons
html = html.replace('id="btn-lang-es"', 'onclick="setLanguage(\'es\')" id="btn-lang-es"');
html = html.replace('id="btn-lang-ca"', 'onclick="setLanguage(\'ca\')" id="btn-lang-ca"');

// Restore close modal
html = html.replace('class="modal-close"', 'class="modal-close" onclick="closeModal()"');

// Restore card buttons
for (let i = 1; i <= 10; i++) {
    const id = String(i).padStart(2, '0');
    const btnId = `id="card-btn-${id}"`;
    html = html.replace(btnId, `onclick="viewFicha('OA-${id}')" ${btnId}`);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Restored onclick to index.html');
