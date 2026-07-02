const fs = require('fs');
let content = fs.readFileSync('ui.js', 'utf8');

// We will replace the start of viewFicha
content = content.replace(
`    const data = AHCState.fichasData[AHCState.currentLanguage][oaId];
    if (data) {
        modalOaCode.textContent = data.code;
        modalOaTitle.textContent = data.title;
        
        if (oaId === 'OA-01') {
            // Render high-performance interactive Dialog Cards component
            modalOaBody.innerHTML = \``,
`    const data = AHCState.fichasData[AHCState.currentLanguage][oaId];
    if (data) {
        modalOaCode.textContent = data.code;
        modalOaTitle.textContent = data.title;
        
        modalOaBody.innerHTML = '';
        const fragment = document.createDocumentFragment();
        
        const isEs = AHCState.currentLanguage === 'es';
        const typeHeader = el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
            (isEs ? 'Tipo de actividad: ' : 'Tipus d\\'activitat: ') + data.type
        );
        fragment.appendChild(typeHeader);
        
        if (oaId === 'OA-01') {
            // Render high-performance interactive Dialog Cards component
            const deck = el('div', { className: 'ahc-dialog-deck' },
                el('div', { className: 'ahc-dialog-card' },
                    el('div', { className: 'ahc-dialog-card__inner', id: 'ahc-card-inner' },
                        el('div', { className: 'ahc-dialog-card__front' },
                            el('span', { className: 'ahc-dialog-card__icon' }, '🧠'),
                            el('div', { className: 'ahc-dialog-card__text', id: 'ahc-card-front-text' }),
                            el('button', { className: 'btn-card ahc-dialog-card__btn-flip', onclick: 'toggleCardFlip()' }, isEs ? 'Voltear' : 'Girar')
                        ),
                        el('div', { className: 'ahc-dialog-card__back' },
                            el('span', { className: 'ahc-dialog-card__icon' }, '💡'),
                            el('div', { className: 'ahc-dialog-card__text', id: 'ahc-card-back-text' }),
                            el('button', { className: 'btn-card ahc-dialog-card__btn-flip', onclick: 'toggleCardFlip()' }, isEs ? 'Volver' : 'Tornar')
                        )
                    )
                ),
                el('div', { className: 'ahc-dialog-deck__controls' },
                    el('button', { className: 'btn-card ahc-dialog-deck__btn', id: 'ahc-btn-prev', onclick: 'changeCard(-1)' }, isEs ? 'Anterior' : 'Anterior'),
                    el('span', { className: 'ahc-dialog-deck__progress', id: 'ahc-deck-progress' }, '1 / 3'),
                    el('button', { className: 'btn-card ahc-dialog-deck__btn', id: 'ahc-btn-next', onclick: 'changeCard(1)' }, isEs ? 'Siguiente' : 'Següent')
                )
            );
            fragment.appendChild(deck);
            modalOaBody.appendChild(fragment);
            // End OA-01 replacement
`);

fs.writeFileSync('ui.js', content);
console.log('Replaced OA-01');
