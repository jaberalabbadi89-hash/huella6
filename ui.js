import { updateDialogCardData, initDragAndDropData, initVideoPlayerState, initHotspotsInteraction, initDragWords, initQuizSet, stopVideoPlayback } from './script.js';


function el(tag, props, ...children) {
    const e = document.createElement(tag);
    if (props) {
        for (const k in props) {
            if (k === 'className') e.className = props[k];
            else if (k === 'id') e.id = props[k];
            else if (k === 'style') e.style.cssText = props[k];
            else if (k === 'innerHTML') e.innerHTML = props[k];
            else if (k === 'textContent') e.textContent = props[k];
            else e.setAttribute(k, props[k]);
        }
    }
    for (const child of children) {
        if (typeof child === 'string') e.appendChild(document.createTextNode(child));
        else if (child) e.appendChild(child);
    }
    return e;
}

export function setLanguage(lang) {
    AHCState.currentLanguage = lang;
    
    // Toggle active buttons + sync accessible pressed state
    const btnEs = document.getElementById('btn-lang-es');
    const btnCa = document.getElementById('btn-lang-ca');
    btnEs.classList.toggle('active', lang === 'es');
    btnCa.classList.toggle('active', lang === 'ca');
    btnEs.setAttribute('aria-pressed', String(lang === 'es'));
    btnCa.setAttribute('aria-pressed', String(lang === 'ca'));

    // Update HTML attributes
    document.documentElement.setAttribute('lang', lang);
    
    // Translate static strings
    const t = AHCState.translations[lang];
    document.getElementById('page-title').textContent = t.pageTitle;
    document.getElementById('nav-dashboard').textContent = t.navDashboard;
    document.getElementById('nav-backlog').textContent = t.navBacklog;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-subtitle').textContent = t.heroSubtitle;
    document.getElementById('active-oas-title').textContent = t.activeOasTitle;
    document.getElementById('backlog-section-title').textContent = t.backlogSectionTitle;
    
    // Table Headers
    document.getElementById('th-code').textContent = t.thCode;
    document.getElementById('th-topic').textContent = t.thTopic;
    document.getElementById('th-goal').textContent = t.thGoal;
    document.getElementById('th-type').textContent = t.thType;
    document.getElementById('th-priority').textContent = t.thPriority;
    document.getElementById('th-status').textContent = t.thStatus;

    // Card 1
    document.getElementById('card-tag-01').textContent = t.cardTag01;
    document.getElementById('card-title-01').textContent = t.cardTitle01;
    document.getElementById('card-inst-01').textContent = t.cardInst01;
    document.getElementById('card-desc-01').textContent = t.cardDesc01;
    document.getElementById('card-prog-lbl-01').textContent = t.cardProgLbl01;
    document.getElementById('card-btn-01').textContent = t.cardBtn01;

    // Card 2
    document.getElementById('card-tag-02').textContent = t.cardTag02;
    document.getElementById('card-title-02').textContent = t.cardTitle02;
    document.getElementById('card-inst-02').textContent = t.cardInst02;
    document.getElementById('card-desc-02').textContent = t.cardDesc02;
    document.getElementById('card-prog-lbl-02').textContent = t.cardProgLbl02;
    document.getElementById('card-btn-02').textContent = t.cardBtn02;

    // Card 3
    document.getElementById('card-tag-03').textContent = t.cardTag03;
    document.getElementById('card-title-03').textContent = t.cardTitle03;
    document.getElementById('card-inst-03').textContent = t.cardInst03;
    document.getElementById('card-desc-03').textContent = t.cardDesc03;
    document.getElementById('card-prog-lbl-03').textContent = t.cardProgLbl03;
    document.getElementById('card-btn-03').textContent = t.cardBtn03;

    // Card 4
    document.getElementById('card-tag-04').textContent = t.cardTag04;
    document.getElementById('card-title-04').textContent = t.cardTitle04;
    document.getElementById('card-inst-04').textContent = t.cardInst04;
    document.getElementById('card-desc-04').textContent = t.cardDesc04;
    document.getElementById('card-prog-lbl-04').textContent = t.cardProgLbl04;
    document.getElementById('card-btn-04').textContent = t.cardBtn04;

    // Cards 05–10 (data-driven para evitar 36 líneas repetidas)
    for (let i = 5; i <= 10; i++) {
        const n = String(i).padStart(2, '0');
        const set = (id, key) => {
            const el = document.getElementById(id);
            if (el && t[key] !== undefined) el.textContent = t[key];
        };
        set(`card-tag-${n}`, `cardTag${n}`);
        set(`card-title-${n}`, `cardTitle${n}`);
        set(`card-inst-${n}`, `cardInst${n}`);
        set(`card-desc-${n}`, `cardDesc${n}`);
        set(`card-prog-lbl-${n}`, `cardProgLbl${n}`);
        set(`card-btn-${n}`, `cardBtn${n}`);
    }

    // Render Backlog Table Row Content
    renderBacklogTable(lang);
}

export function renderBacklogTable(lang) {
    const tbody = document.getElementById('backlog-table-body');
    tbody.innerHTML = '';
    const fragment = document.createDocumentFragment();
    
    AHCState.backlogData.forEach(row => {
        const tr = document.createElement('tr');
        if (row.rowClass) tr.className = row.rowClass;
        
        const tdCode = document.createElement('td');
        const strong = document.createElement('strong');
        strong.textContent = row.code;
        tdCode.appendChild(strong);
        
        const tdTopic = document.createElement('td');
        tdTopic.textContent = row.topic[lang];
        
        const tdGoal = document.createElement('td');
        tdGoal.textContent = row.goal[lang];
        
        const tdH5p = document.createElement('td');
        const spanH5p = document.createElement('span');
        spanH5p.className = 'badge-type';
        spanH5p.textContent = row.h5p;
        tdH5p.appendChild(spanH5p);
        
        const tdPriority = document.createElement('td');
        const spanPriority = document.createElement('span');
        spanPriority.className = 'priority';
        spanPriority.textContent = row.priority[lang];
        tdPriority.appendChild(spanPriority);
        
        const tdStatus = document.createElement('td');
        const spanStatus = document.createElement('span');
        spanStatus.className = `status ${row.class}`;
        spanStatus.textContent = row.status[lang];
        tdStatus.appendChild(spanStatus);
        
        tr.appendChild(tdCode);
        tr.appendChild(tdTopic);
        tr.appendChild(tdGoal);
        tr.appendChild(tdH5p);
        tr.appendChild(tdPriority);
        tr.appendChild(tdStatus);
        
        fragment.appendChild(tr);
    });
    
    tbody.appendChild(fragment);
}

export function viewFicha(oaId) {
    const modal = document.getElementById('ficha-modal');
    const modalOaCode = document.getElementById('modal-oa-code');
    const modalOaTitle = document.getElementById('modal-oa-title');
    const modalOaBody = document.getElementById('modal-oa-body');

    const data = AHCState.fichasData[AHCState.currentLanguage][oaId];
    if (data) {
        modalOaCode.textContent = data.code;
        modalOaTitle.textContent = data.title;
        
        modalOaBody.innerHTML = '';
        const fragment = document.createDocumentFragment();
        
        const isEs = AHCState.currentLanguage === 'es';
        const typeHeader = el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
            (isEs ? 'Tipo de actividad: ' : 'Tipus d\'activitat: ') + data.type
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


            // Reset state indices
            AHCState.activeDialogDeck = AHCState.dialogCards;
            AHCState.currentCardIndex = 0;
            updateDialogCardData();
        } else if (oaId === 'OA-02') {
            // Render high-performance interactive Drag and Drop component
            modalOaBody.innerHTML = '';
            const fragment = document.createDocumentFragment();
            const isEs = AHCState.currentLanguage === 'es';

            fragment.appendChild(el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
                (isEs ? 'Tipo de actividad: ' : 'Tipus d\'activitat: ') + data.type
            ));

            fragment.appendChild(el('p', { style: 'font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;' }, 
                isEs ? 'Clasifica los elementos arrastrándolos al alcance correcto (Alcance 1, 2 o 3):' 
                     : 'Classifica els elements arrossegant-los a l\'abast correcte (Abast 1, 2 o 3):'
            ));

            const dragDropContainer = el('div', { className: 'ahc-drag-drop' },
                el('div', { className: 'ahc-drag-drop__draggables', id: 'ahc-draggables-container' }),
                el('div', { className: 'ahc-drag-drop__dropzones' },
                    el('div', { className: 'ahc-dropzone', id: 'zone-scope-1' },
                        el('div', { className: 'ahc-dropzone__title' }, isEs ? 'Alcance 1 (Scope 1)' : 'Abast 1 (Scope 1)'),
                        el('div', { className: 'ahc-dropzone__subtitle' }, isEs ? 'Emisiones directas (combustibles)' : 'Emissions directes (combustibles)'),
                        el('div', { className: 'ahc-dropzone__list', id: 'list-scope-1' })
                    ),
                    el('div', { className: 'ahc-dropzone', id: 'zone-scope-2' },
                        el('div', { className: 'ahc-dropzone__title' }, isEs ? 'Alcance 2 (Scope 2)' : 'Abast 2 (Scope 2)'),
                        el('div', { className: 'ahc-dropzone__subtitle' }, isEs ? 'Emisiones indirectas por energía comprada' : 'Emissions indirectes per energia comprada'),
                        el('div', { className: 'ahc-dropzone__list', id: 'list-scope-2' })
                    ),
                    el('div', { className: 'ahc-dropzone', id: 'zone-scope-3' },
                        el('div', { className: 'ahc-dropzone__title' }, isEs ? 'Alcance 3 (Scope 3)' : 'Abast 3 (Scope 3)'),
                        el('div', { className: 'ahc-dropzone__subtitle' }, isEs ? 'Cadena de valor y viajes corporativos' : 'Cadena de valor i viatges corporatius'),
                        el('div', { className: 'ahc-dropzone__list', id: 'list-scope-3' })
                    )
                ),
                el('div', { className: 'ahc-drag-drop__actions' },
                    el('button', { className: 'btn-card ahc-drag-drop__btn', onclick: 'resetDragAndDrop()' }, isEs ? 'Reiniciar' : 'Reiniciar'),
                    el('span', { className: 'ahc-drag-drop__score', id: 'ahc-drag-score' }),
                    el('button', { className: 'btn-card ahc-drag-drop__btn', onclick: 'checkDragAndDropAnswers()' }, isEs ? 'Comprobar' : 'Comprovar')
                )
            );
            fragment.appendChild(dragDropContainer);
            modalOaBody.appendChild(fragment);
            initDragAndDropData();
        } else if (oaId === 'OA-03') {
            // Render high-performance interactive Video Player simulation
            modalOaBody.innerHTML = '';
            const fragment = document.createDocumentFragment();
            const isEs = AHCState.currentLanguage === 'es';

            fragment.appendChild(el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
                (isEs ? 'Tipo de actividad: ' : 'Tipus d\'activitat: ') + data.type
            ));

            fragment.appendChild(el('p', { style: 'font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;' }, 
                isEs ? 'Simulación interactiva del video explicativo. Responde correctamente a las preguntas para evitar penalizaciones de tiempo.' 
                     : 'Simulació interactiva del vídeo explicatiu. Respon correctament a les preguntes per evitar penalitzacions de temps.'
            ));

            const playerContainer = el('div', { className: 'ahc-player', id: 'ahc-video-player' },
                el('div', { className: 'ahc-player__screen', id: 'ahc-player-screen' },
                    el('div', { className: 'ahc-player__video-mock' },
                        el('div', { className: 'ahc-player__play-icon', id: 'ahc-video-play-icon' }, '▶'),
                        el('div', { className: 'ahc-player__time-overlay', id: 'ahc-video-time' }, '00:00'),
                        el('div', { className: 'ahc-player__scene-label', id: 'ahc-video-scene' }, isEs ? 'Explicación Inicial' : 'Explicació Inicial')
                    ),
                    el('div', { className: 'ahc-player__overlay ahc-player__overlay--hidden', id: 'ahc-player-overlay' },
                        el('div', { className: 'ahc-player__question-card' },
                            el('div', { className: 'ahc-player__question-title', id: 'ahc-video-question' }),
                            el('div', { className: 'ahc-player__options', id: 'ahc-video-options' })
                        )
                    )
                ),
                el('div', { className: 'ahc-player__controls' },
                    el('button', { className: 'btn-card ahc-player__btn-play', id: 'ahc-video-btn-play', onclick: 'toggleVideoPlayback()' }, 'Play'),
                    el('div', { className: 'ahc-player__timeline' },
                        el('div', { className: 'ahc-player__progress-bar' },
                            el('div', { className: 'ahc-player__progress', id: 'ahc-video-progress', style: 'width: 0%' })
                        )
                    )
                )
            );
            
            fragment.appendChild(playerContainer);
            modalOaBody.appendChild(fragment);
            initVideoPlayerState();
        } else if (oaId === 'OA-04') {
            // Render dynamic interactive Image Hotspots component
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;">
                    ${AHCState.currentLanguage === 'es' 
                        ? 'Explora el plano interactivo de la casa haciendo clic en los puntos calientes para descubrir cómo ahorrar energía:' 
                        : 'Explora el plànol interactiu de la casa fent clic en els punts calents per descobrir com estalviar energia:'}
                </p>
                
                <div class="ahc-hotspots" id="ahc-hotspots-component">
                    <div class="ahc-hotspots__container">
                        <img src="house_layout.png?v=10" alt="Plano interactivo de la casa" class="ahc-hotspots__image">
                        
                        <!-- Hotspot 1: Nevera (Kitchen, bottom left) -->
                        <div class="ahc-hotspot" style="top: 65%; left: 22%;" id="hotspot-nevera">
                            <button class="ahc-hotspot__marker" onclick="toggleHotspotTooltip('nevera', event)" aria-label="Nevera / Frigorífic" aria-expanded="false">
                                <span class="ahc-hotspot__icon">❄️</span>
                            </button>
                            <div class="ahc-hotspot__tooltip ahc-hotspot__tooltip--top">
                                <div class="ahc-hotspot__tooltip-title">
                                    <span>❄️</span>
                                    <span>${AHCState.currentLanguage === 'es' ? 'Nevera / Congelador' : 'Nevera / Congelador'}</span>
                                </div>
                                <div class="ahc-hotspot__tooltip-body">
                                    ${AHCState.currentLanguage === 'es' 
                                        ? 'Los frigoríficos antiguos consumen el doble de energía que los modernos. Reemplázalos por modelos eficientes y limpia sus bobinas regularmente.' 
                                        : 'Els frigorífics antics consumeixen el doble d\'energia que els moderns. Substitueix-los per models eficients i neteja les bobines regularment.'}
                                </div>
                            </div>
                        </div>

                        <!-- Hotspot 2: Aire Acondicionado (Bedroom, top right) -->
                        <div class="ahc-hotspot" style="top: 38%; left: 56%;" id="hotspot-aire">
                            <button class="ahc-hotspot__marker" onclick="toggleHotspotTooltip('aire', event)" aria-label="Aire Acondicionado / Aire Condicionat" aria-expanded="false">
                                <span class="ahc-hotspot__icon">💨</span>
                            </button>
                            <div class="ahc-hotspot__tooltip ahc-hotspot__tooltip--bottom">
                                <div class="ahc-hotspot__tooltip-title">
                                    <span>💨</span>
                                    <span>${AHCState.currentLanguage === 'es' ? 'Aire Acondicionado' : 'Aire Condicionat'}</span>
                                </div>
                                <div class="ahc-hotspot__tooltip-body">
                                    ${AHCState.currentLanguage === 'es' 
                                        ? 'Bajar el aire acondicionado de 24°C aumenta el consumo eléctrico un 8%. Ajústalo a 24°C y limpia los filtros mensualmente.' 
                                        : 'Abaixar l\'aire condicionat de 24°C augmenta el consum elèctric un 8%. Ajusta\'l a 24°C i neteja els filtres mensualment.'}
                                </div>
                            </div>
                        </div>

                        <!-- Hotspot 3: Modo Espera (Vampiro) (Living room TV, bottom right) -->
                        <div class="ahc-hotspot" style="top: 75%; left: 68%;" id="hotspot-espera">
                            <button class="ahc-hotspot__marker" onclick="toggleHotspotTooltip('espera', event)" aria-label="Modo Espera / Mode Espera" aria-expanded="false">
                                <span class="ahc-hotspot__icon">🔌</span>
                            </button>
                            <div class="ahc-hotspot__tooltip ahc-hotspot__tooltip--top">
                                <div class="ahc-hotspot__tooltip-title">
                                    <span>🔌</span>
                                    <span>${AHCState.currentLanguage === 'es' ? 'Consumo Vampiro' : 'Consum Vampir'}</span>
                                </div>
                                <div class="ahc-hotspot__tooltip-body">
                                    ${AHCState.currentLanguage === 'es' 
                                        ? 'Los aparatos en modo de espera consumen un 10% de electricidad inútilmente. Usa regletas inteligentes y apágalos por completo.' 
                                        : 'Els aparells en mode d\'espera consumeixen un 10% d\'electricitat inútilment. Utilitza regletes intel·ligents i apaga\'ls completament.'}
                                </div>
                            </div>
                        </div>

                        <!-- Hotspot 4: Iluminación (Bathroom/Ceiling, top left) -->
                        <div class="ahc-hotspot" style="top: 25%; left: 33%;" id="hotspot-iluminacion">
                            <button class="ahc-hotspot__marker" onclick="toggleHotspotTooltip('iluminacion', event)" aria-label="Iluminación / Il·luminació" aria-expanded="false">
                                <span class="ahc-hotspot__icon">💡</span>
                            </button>
                            <div class="ahc-hotspot__tooltip ahc-hotspot__tooltip--right">
                                <div class="ahc-hotspot__tooltip-title">
                                    <span>💡</span>
                                    <span>${AHCState.currentLanguage === 'es' ? 'Iluminación LED' : 'Il·luminació LED'}</span>
                                </div>
                                <div class="ahc-hotspot__tooltip-body">
                                    ${AHCState.currentLanguage === 'es' 
                                        ? 'Las bombillas tradicionales pierden el 90% de energía en forma de calor. Reemplázalas por luces LED, que ahorran un 80%.' 
                                        : 'Les bombelles tradicionals perden el 90% d\'energia en forma de calor. Substitueix-les per llums LED, que estalvien un 80%.'}
                                </div>
                            </div>
                        </div>

                        <!-- Hotspot 5: Lavadora (Laundry Room, middle) -->
                        <div class="ahc-hotspot" style="top: 60%; left: 48%;" id="hotspot-lavadora">
                            <button class="ahc-hotspot__marker" onclick="toggleHotspotTooltip('lavadora', event)" aria-label="Lavadora / Rentadora" aria-expanded="false">
                                <span class="ahc-hotspot__icon">🧼</span>
                            </button>
                            <div class="ahc-hotspot__tooltip ahc-hotspot__tooltip--left">
                                <div class="ahc-hotspot__tooltip-title">
                                    <span>🧼</span>
                                    <span>${AHCState.currentLanguage === 'es' ? 'Lavadora Eficiente' : 'Rentadora Eficient'}</span>
                                </div>
                                <div class="ahc-hotspot__tooltip-body">
                                    ${AHCState.currentLanguage === 'es' 
                                        ? 'Calentar agua consume el 90% de la energía de la lavadora. Lava la ropa a 30°C para ahorrar electricidad.' 
                                        : 'Escalfar aigua consumeix el 90% de l\'energia de la rentadora. Rentar la roba a 30°C per estalviar electricitat.'}
                                </div>
                            </div>
                        </div>

                    </div>
                    
                    <div class="ahc-hotspots__instructions">
                        <p>💡 ${AHCState.currentLanguage === 'es' 
                            ? 'Haz clic en los iconos parpadeantes para descubrir los EcoGestos de ahorro.' 
                            : 'Fes clic en les icones parpellejants per descobrir els EcoGestos d\'estalvi.'}</p>
                    </div>
                </div>
            `;
            initHotspotsInteraction();
        } else if (oaId === 'OA-05') {
            // True/False (Verdadero/Falso)
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <div class="ahc-truefalse" id="ahc-truefalse">
                    <p class="ahc-truefalse__statement">
                        ${AHCState.currentLanguage === 'es'
                            ? 'El cambio climático es un ciclo natural de la Tierra y las emisiones humanas no tienen un impacto significativo en él.'
                            : 'El canvi climàtic és un cicle natural de la Terra i les emissions humanes no tenen un impacte significatiu en ell.'}
                    </p>
                    <div class="ahc-truefalse__options">
                        <button class="ahc-truefalse__btn" data-val="true" onclick="answerTrueFalse(true, this)">✔ ${AHCState.currentLanguage === 'es' ? 'Verdadero' : 'Vertader'}</button>
                        <button class="ahc-truefalse__btn" data-val="false" onclick="answerTrueFalse(false, this)">✘ ${AHCState.currentLanguage === 'es' ? 'Falso' : 'Fals'}</button>
                    </div>
                    <div class="ahc-truefalse__feedback" id="ahc-truefalse-feedback"></div>
                    <button class="btn-card ahc-truefalse__retry" id="ahc-truefalse-retry" style="display:none;" onclick="resetTrueFalse()">
                        ${AHCState.currentLanguage === 'es' ? 'Reintentar' : 'Reintentar'}
                    </button>
                </div>
            `;
        } else if (oaId === 'OA-06') {
            // Dialog Cards (Glosario) — reutiliza el componente de OA-01 con otro mazo
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <div class="ahc-dialog-deck">
                    <div class="ahc-dialog-card">
                        <div class="ahc-dialog-card__inner" id="ahc-card-inner">
                            <div class="ahc-dialog-card__front">
                                <span class="ahc-dialog-card__icon">📖</span>
                                <div class="ahc-dialog-card__text" id="ahc-card-front-text"></div>
                                <button class="btn-card ahc-dialog-card__btn-flip" onclick="toggleCardFlip()">
                                    ${AHCState.currentLanguage === 'es' ? 'Voltear' : 'Girar'}
                                </button>
                            </div>
                            <div class="ahc-dialog-card__back">
                                <span class="ahc-dialog-card__icon">✅</span>
                                <div class="ahc-dialog-card__text" id="ahc-card-back-text"></div>
                                <button class="btn-card ahc-dialog-card__btn-flip" onclick="toggleCardFlip()">
                                    ${AHCState.currentLanguage === 'es' ? 'Volver' : 'Tornar'}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="ahc-dialog-deck__controls">
                        <button class="btn-card ahc-dialog-deck__btn" id="ahc-btn-prev" onclick="changeCard(-1)">
                            ${AHCState.currentLanguage === 'es' ? 'Anterior' : 'Anterior'}
                        </button>
                        <span class="ahc-dialog-deck__progress" id="ahc-deck-progress">1 / 3</span>
                        <button class="btn-card ahc-dialog-deck__btn" id="ahc-btn-next" onclick="changeCard(1)">
                            ${AHCState.currentLanguage === 'es' ? 'Siguiente' : 'Següent'}
                        </button>
                    </div>
                </div>
            `;
            AHCState.activeDialogDeck = AHCState.glossaryCards;
            AHCState.currentCardIndex = 0;
            updateDialogCardData();
        } else if (oaId === 'OA-07') {
            // Find the Hotspot — identifica las renovables
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;">
                    ${AHCState.currentLanguage === 'es'
                        ? 'Haz clic en las 4 fuentes de energía renovable. Cuidado con la fuente contaminante.'
                        : 'Fes clic en les 4 fonts d\'energia renovable. Compte amb la font contaminant.'}
                </p>
                <div class="ahc-find__grid" id="ahc-find-grid">
                    <button class="ahc-find__item" data-correct="true" onclick="findEnergy(this)"><span class="ahc-find__icon">☀️</span><span>${AHCState.currentLanguage === 'es' ? 'Solar' : 'Solar'}</span></button>
                    <button class="ahc-find__item" data-correct="true" onclick="findEnergy(this)"><span class="ahc-find__icon">🌬️</span><span>${AHCState.currentLanguage === 'es' ? 'Eólica' : 'Eòlica'}</span></button>
                    <button class="ahc-find__item" data-correct="true" onclick="findEnergy(this)"><span class="ahc-find__icon">💧</span><span>${AHCState.currentLanguage === 'es' ? 'Hidráulica' : 'Hidràulica'}</span></button>
                    <button class="ahc-find__item" data-correct="true" onclick="findEnergy(this)"><span class="ahc-find__icon">🌋</span><span>${AHCState.currentLanguage === 'es' ? 'Geotérmica' : 'Geotèrmica'}</span></button>
                    <button class="ahc-find__item" data-correct="false" onclick="findEnergy(this)"><span class="ahc-find__icon">🏭</span><span>${AHCState.currentLanguage === 'es' ? 'Carbón' : 'Carbó'}</span></button>
                </div>
                <div class="ahc-find__feedback" id="ahc-find-feedback"></div>
                <div class="ahc-find__actions">
                    <button class="btn-card" onclick="resetFind()">${AHCState.currentLanguage === 'es' ? 'Reiniciar' : 'Reiniciar'}</button>
                    <span class="ahc-find__score" id="ahc-find-score">0 / 4</span>
                </div>
            `;
            AHCState.findFound = 0;
        } else if (oaId === 'OA-08') {
            // Drag the Words (Mitigación vs Adaptación)
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 12px;">
                    ${AHCState.currentLanguage === 'es'
                        ? 'Arrastra las palabras a los huecos correctos para completar el texto.'
                        : 'Arrossega les paraules als buits correctes per completar el text.'}
                </p>
                <div class="ahc-dragwords__bank" id="ahc-dragwords-bank"></div>
                <p class="ahc-dragwords__text" id="ahc-dragwords-text"></p>
                <div class="ahc-dragwords__actions">
                    <button class="btn-card" onclick="resetDragWords()">${AHCState.currentLanguage === 'es' ? 'Reiniciar' : 'Reiniciar'}</button>
                    <span class="ahc-dragwords__score" id="ahc-dragwords-score"></span>
                    <button class="btn-card" onclick="checkDragWords()">${AHCState.currentLanguage === 'es' ? 'Comprobar' : 'Comprovar'}</button>
                </div>
            `;
            initDragWords();
        } else if (oaId === 'OA-09') {
            // Accordion (Beneficios)
            const A = AHCState.currentLanguage === 'es' ? {
                a: ['🌿 Beneficios Ambientales', 'Protegemos la biodiversidad y reducimos la frecuencia de eventos climáticos extremos.'],
                b: ['💶 Beneficios Económicos', 'La eficiencia energética reduce las facturas de electricidad y fomenta el empleo verde.'],
                c: ['❤️ Beneficios para la Salud', 'Menos emisiones significan un aire más limpio, reduciendo enfermedades respiratorias.']
            } : {
                a: ['🌿 Beneficis Ambientals', 'Protegim la biodiversitat i reduïm la freqüència d\'esdeveniments climàtics extrems.'],
                b: ['💶 Beneficis Econòmics', 'L\'eficiència energètica redueix les factures d\'electricitat i fomenta l\'ocupació verda.'],
                c: ['❤️ Beneficis per a la Salut', 'Menys emissions signifiquen un aire més net, reduint malalties respiratòries.']
            };
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 12px;">
                    ${AHCState.currentLanguage === 'es' ? 'Despliega los paneles para descubrir los beneficios.' : 'Desplega els panells per descobrir els beneficis.'}
                </p>
                <div class="ahc-accordion" id="ahc-accordion">
                    ${[A.a, A.b, A.c].map(p => `
                        <div class="ahc-accordion__item">
                            <button class="ahc-accordion__header" aria-expanded="false">
                                <span>${p[0]}</span><span class="ahc-accordion__chevron">▾</span>
                            </button>
                            <div class="ahc-accordion__panel"><div class="ahc-accordion__inner">${p[1]}</div></div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (oaId === 'OA-10') {
            // Question Set (Evaluación final)
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                <div class="ahc-quizset" id="ahc-quizset">
                    <div class="ahc-quizset__progress" id="ahc-quizset-progress"></div>
                    <div class="ahc-quizset__body" id="ahc-quizset-body"></div>
                </div>
            `;
            initQuizSet();
        } else {
            // Render default technical sheet
            modalOaBody.innerHTML = `
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    ${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\'activitat'}: ${data.type}
                </p>
                ${data.body}
            `;
        }
        
        if (typeof initVideoPlayerState === 'function') initVideoPlayerState();
        if (typeof initHotspotsInteraction === 'function') initHotspotsInteraction();
        if (typeof resetFind === 'function') resetFind();
        if (typeof initQuizSet === 'function') initQuizSet();
        
        modal.showModal(); // Native API activation
        document.body.style.overflow = 'hidden'; // Avoid background window scroll
    }
}

export function closeModal() {
    const modal = document.getElementById('ficha-modal');
    modal.close(); // Native close API call
    document.body.style.overflow = 'auto'; // Restore normal scrolling
    
    // Memory Leak Prevention: Clear all active timers/intervals
    if (AHCState.cardFlipTimeout) { clearTimeout(AHCState.cardFlipTimeout); AHCState.cardFlipTimeout = null; }
    if (AHCState.videoPlaybackTimer) { clearInterval(AHCState.videoPlaybackTimer); AHCState.videoPlaybackTimer = null; }
    if (AHCState.videoFlashTimeout) { clearTimeout(AHCState.videoFlashTimeout); AHCState.videoFlashTimeout = null; }
    if (AHCState.videoResumeTimeout) { clearTimeout(AHCState.videoResumeTimeout); AHCState.videoResumeTimeout = null; }
    if (AHCState.findIncorrectTimeout) { clearTimeout(AHCState.findIncorrectTimeout); AHCState.findIncorrectTimeout = null; }
    if (AHCState.quizTimeout) { clearTimeout(AHCState.quizTimeout); AHCState.quizTimeout = null; }

    // Reset general playing state
    AHCState.isVideoPlaying = false;
    
    // Explicitly destroy DOM elements inside the modal to free up memory and orphan listeners immediately
    const modalOaBody = document.getElementById('modal-oa-body');
    if (modalOaBody) {
        modalOaBody.innerHTML = '';
    }
}

export function toggleAccordion(header) {
    const item = header.closest('.ahc-accordion__item');
    const open = item.classList.toggle('ahc-accordion__item--open');
    header.setAttribute('aria-expanded', open ? 'true' : 'false');
}








