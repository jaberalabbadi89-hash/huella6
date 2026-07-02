import { renderBacklogTable } from './ui.js';

// Global language state



// -------------------------------------------------------------
// 2. DICTIONARIES & TRANSLATIONS
// -------------------------------------------------------------

// Estado real de la Biblioteca H5P AHC (proyecto 6): 10 OA terminados y
// empaquetados (v1.0.0, CC BY-NC-SA 4.0). Fuente: 01_Catalogo_general/Catalogo_H5P.md.

// -------------------------------------------------------------
// 3. SET LANGUAGE FUNCTION
// -------------------------------------------------------------






// -------------------------------------------------------------
// 4. DYNAMIC FICHA DOCUMENTAL MODAL IN ES & CA
// -------------------------------------------------------------







// Global Dialog Cards state parameters

// Mazo del Glosario (OA-06), mismo componente de tarjetas que OA-01

// Mazo activo (apunta a AHCState.dialogCards o AHCState.glossaryCards según el OA abierto)

function toggleCardFlip() {
    const cardInner = document.getElementById('ahc-card-inner');
    if (cardInner) {
        cardInner.classList.toggle('ahc-dialog-card__inner--flipped');
    }
}

function changeCard(direction) {
    const cardInner = document.getElementById('ahc-card-inner');
    if (cardInner && cardInner.classList.contains('ahc-dialog-card__inner--flipped')) {
        cardInner.classList.remove('ahc-dialog-card__inner--flipped');
        // Rotate transition duration offset fallback
        if (AHCState.cardFlipTimeout) clearTimeout(AHCState.cardFlipTimeout);
        AHCState.cardFlipTimeout = setTimeout(() => {
            AHCState.currentCardIndex = (AHCState.currentCardIndex + direction + AHCState.activeDialogDeck[AHCState.currentLanguage].length) % AHCState.activeDialogDeck[AHCState.currentLanguage].length;
            updateDialogCardData();
        }, 150);
    } else {
        AHCState.currentCardIndex = (AHCState.currentCardIndex + direction + AHCState.activeDialogDeck[AHCState.currentLanguage].length) % AHCState.activeDialogDeck[AHCState.currentLanguage].length;
        updateDialogCardData();
    }
}

export function updateDialogCardData() {
    const frontText = document.getElementById('ahc-card-front-text');
    const backText = document.getElementById('ahc-card-back-text');
    const progressText = document.getElementById('ahc-deck-progress');
    
    if (frontText && backText && progressText) {
        const deck = AHCState.activeDialogDeck[AHCState.currentLanguage];
        const card = deck[AHCState.currentCardIndex];
        
        frontText.textContent = card.q;
        backText.textContent = card.a;
        progressText.textContent = `${AHCState.currentCardIndex + 1} / ${deck.length}`;
    }
}



// Global Drag and Drop state parameters

export function initDragAndDropData() {
    const container = document.getElementById('ahc-draggables-container');
    const scoreText = document.getElementById('ahc-drag-score');
    
    if (container && scoreText) {
        container.innerHTML = '';
        scoreText.textContent = '';
        
        const items = AHCState.dragItems[AHCState.currentLanguage];
        // Shuffle elements randomly
        const shuffledItems = [...items].sort(() => Math.random() - 0.5);
        
        shuffledItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'ahc-draggable';
            div.id = item.id;
            div.draggable = true;
            div.textContent = item.text;
            
            // Set Drag event listeners
            div.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', div.id);
                div.classList.add('ahc-draggable--dragging');
            });
            
            div.addEventListener('dragend', () => {
                div.classList.remove('ahc-draggable--dragging');
            });
            
            container.appendChild(div);
        });
        
        bindDropzoneListeners();
    }
}

function bindDropzoneListeners() {
    const droplists = document.querySelectorAll('.ahc-dropzone__list');
    const container = document.getElementById('ahc-draggables-container');
    
    if (container) {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            const draggable = document.getElementById(id);
            if (draggable) {
                draggable.className = 'ahc-draggable';
                container.appendChild(draggable);
            }
        });
    }
    
    droplists.forEach(list => {
        const zone = list.closest('.ahc-dropzone');
        
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('ahc-dropzone--over');
        });
        
        zone.addEventListener('dragleave', () => {
            zone.classList.remove('ahc-dropzone--over');
        });
        
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('ahc-dropzone--over');
            const id = e.dataTransfer.getData('text/plain');
            const draggable = document.getElementById(id);
            if (draggable) {
                draggable.className = 'ahc-draggable';
                list.appendChild(draggable);
            }
        });
    });
}

function checkDragAndDropAnswers() {
    const items = AHCState.dragItems[AHCState.currentLanguage];
    let correctCount = 0;
    let totalItems = items.length;
    
    items.forEach(item => {
        const element = document.getElementById(item.id);
        if (element) {
            const parentList = element.parentElement;
            if (parentList) {
                const parentId = parentList.id;
                
                if (parentId === item.correctZone) {

correctCount++;

element.classList.add('ahc-draggable--correct');

element.classList.remove('ahc-draggable--incorrect');
                } else if (parentId === 'ahc-draggables-container') {

element.className = 'ahc-draggable';
                } else {

element.classList.add('ahc-draggable--incorrect');

element.classList.remove('ahc-draggable--correct');
                }
            }
        }
    });
    
    const scoreText = document.getElementById('ahc-drag-score');
    if (scoreText) {
        scoreText.textContent = `${AHCState.currentLanguage === 'es' ? 'Puntuación' : 'Puntuació'}: ${correctCount} / ${totalItems}`;
    }
}

function resetDragAndDrop() {
    const container = document.getElementById('ahc-draggables-container');
    const lists = document.querySelectorAll('.ahc-dropzone__list');
    
    if (container) {
        lists.forEach(list => {
            const draggables = list.querySelectorAll('.ahc-draggable');
            draggables.forEach(draggable => {
                draggable.className = 'ahc-draggable';
                container.appendChild(draggable);
            });
        });
        
        initDragAndDropData();
    }
}

// ==========================================================================
// INTERACTIVE VIDEO STATE MANAGEMENT & LOGIC (OA-03)
// ==========================================================================



export function initVideoPlayerState() {
    AHCState.videoPlaybackTimer = null;
    AHCState.videoCurrentTime = 0;
    AHCState.isVideoPlaying = false;
    AHCState.triggeredStops = {};
    updateVideoUI();
}

function toggleVideoPlayback() {
    const playBtn = document.getElementById('ahc-video-btn-play');
    const playIcon = document.getElementById('ahc-video-play-icon');
    
    if (AHCState.isVideoPlaying) {
        stopVideoPlayback();
    } else {
        AHCState.isVideoPlaying = true;
        if (playBtn) playBtn.textContent = "Pause";
        if (playIcon) playIcon.style.opacity = "0";
        
        if (AHCState.videoPlaybackTimer) clearInterval(AHCState.videoPlaybackTimer);
        AHCState.videoPlaybackTimer = setInterval(() => {
            AHCState.videoCurrentTime++;
            
            // Check if current time has an interactive stop
            if (AHCState.videoStopQuestions[AHCState.videoCurrentTime] && !AHCState.triggeredStops[AHCState.videoCurrentTime]) {
                triggerVideoStop(AHCState.videoCurrentTime);
            }
            
            if (AHCState.videoCurrentTime >= AHCState.videoDuration) {
                AHCState.videoCurrentTime = AHCState.videoDuration;
                stopVideoPlayback();
                alert(AHCState.currentLanguage === 'es' ? "¡Video finalizado con éxito!" : "¡Vídeo finalitzat amb èxit!");
            }
            
            updateVideoUI();
        }, 1000); // 1 second increments
    }
}

export function stopVideoPlayback() {
    AHCState.isVideoPlaying = false;
    const playBtn = document.getElementById('ahc-video-btn-play');
    const playIcon = document.getElementById('ahc-video-play-icon');
    
    if (playBtn) playBtn.textContent = "Play";
    if (playIcon) playIcon.style.opacity = "0.65";
    
    if (AHCState.videoPlaybackTimer) {
        clearInterval(AHCState.videoPlaybackTimer);
        AHCState.videoPlaybackTimer = null;
    }
}

function updateVideoUI() {
    const timeDisplay = document.getElementById('ahc-video-time');
    const progressDisplay = document.getElementById('ahc-video-progress');
    const sceneDisplay = document.getElementById('ahc-video-scene');
    
    if (timeDisplay && progressDisplay) {
        // Format time display as MM:SS
        const minutes = Math.floor(AHCState.videoCurrentTime / 60);
        const seconds = AHCState.videoCurrentTime % 60;
        timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        // Progress percentage width
        const pct = (AHCState.videoCurrentTime / AHCState.videoDuration) * 100;
        progressDisplay.style.width = `${pct}%`;
        
        // Dynamically update the current scene label based on time range
        if (sceneDisplay) {
            if (AHCState.videoCurrentTime < 135) {
                sceneDisplay.textContent = AHCState.currentLanguage === 'es' ? "1. Explicación Inicial" : "1. Explicació Inicial";
            } else if (AHCState.videoCurrentTime < 270) {
                sceneDisplay.textContent = AHCState.currentLanguage === 'es' ? "2. Consumo Eléctrico" : "2. Consum Elèctric";
            } else if (AHCState.videoCurrentTime < 405) {
                sceneDisplay.textContent = AHCState.currentLanguage === 'es' ? "3. Alcance de Emisiones" : "3. Abast d'Emissions";
            } else {
                sceneDisplay.textContent = AHCState.currentLanguage === 'es' ? "4. Viajes y Reporte" : "4. Viatges i Report";
            }
        }
    }
}

function triggerVideoStop(timestamp) {
    stopVideoPlayback();
    
    const overlay = document.getElementById('ahc-player-overlay');
    const questionText = document.getElementById('ahc-video-question');
    const optionsContainer = document.getElementById('ahc-video-options');
    
    if (overlay && questionText && optionsContainer) {
        const question = AHCState.videoStopQuestions[timestamp];
        questionText.textContent = question.q[AHCState.currentLanguage];
        optionsContainer.innerHTML = '';
        
        if (question.type === 'options' || question.type === 'boolean') {
            question.options[AHCState.currentLanguage].forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'ahc-player__option-btn';
                btn.textContent = opt.text;
                btn.onclick = () => submitVideoAnswer(timestamp, opt.correct);
                optionsContainer.appendChild(btn);
            });
        } else if (question.type === 'blank') {
            const group = document.createElement('div');
            group.className = 'ahc-player__input-group';
            
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'ahc-player__input-text';
            input.placeholder = AHCState.currentLanguage === 'es' ? 'Ingresa el número (ej: 3)' : 'Introdueix el número (ej: 3)';
            input.id = 'ahc-video-blank-input';
            
            const btn = document.createElement('button');
            btn.className = 'btn-card ahc-player__btn-play';
            btn.textContent = AHCState.currentLanguage === 'es' ? 'Enviar' : 'Enviar';
            btn.onclick = () => {
                const isCorrect = input.value.trim() === question.correctAnswer;
                submitVideoAnswer(timestamp, isCorrect);
            };
            
            group.appendChild(input);
            group.appendChild(btn);
            optionsContainer.appendChild(group);
        }
        
        overlay.classList.remove('ahc-player__overlay--hidden');
    }
}

function submitVideoAnswer(timestamp, isCorrect) {
    const overlay = document.getElementById('ahc-player-overlay');
    const playerScreen = document.getElementById('ahc-player-screen');
    
    if (isCorrect) {
        // Record correct completion for this stop
        AHCState.triggeredStops[timestamp] = true;
        if (overlay) overlay.classList.add('ahc-player__overlay--hidden');
        toggleVideoPlayback(); // Resume playback
    } else {
        // Penalty logic: flash red screen then rewind
        if (playerScreen) {
            playerScreen.classList.add('ahc-player__screen--flash-red');
            // Remove flash animation class after completion
            if (AHCState.videoFlashTimeout) clearTimeout(AHCState.videoFlashTimeout);
            AHCState.videoFlashTimeout = setTimeout(() => {
                playerScreen.classList.remove('ahc-player__screen--flash-red');
            }, 500);
        }
        
        // Hide overlay, rewind time and restart playback
        if (overlay) overlay.classList.add('ahc-player__overlay--hidden');
        
        const question = AHCState.videoStopQuestions[timestamp];
        AHCState.videoCurrentTime = question.rewindTime; // Penalty Rewind
        updateVideoUI();
        
        // Brief delay before resuming playback
        if (AHCState.videoResumeTimeout) clearTimeout(AHCState.videoResumeTimeout);
        AHCState.videoResumeTimeout = setTimeout(() => {
            toggleVideoPlayback();
        }, 600);
    }
}

// ==========================================================================
// IMAGE HOTSPOTS INTERACTION LOGIC (OA-04)
// ==========================================================================

export function initHotspotsInteraction() {
    const component = document.getElementById('ahc-hotspots-component');
    if (component) {
        component.addEventListener('click', (e) => {
            const marker = e.target.closest('.ahc-hotspot__marker');
            const tooltip = e.target.closest('.ahc-hotspot__tooltip');
            if (!marker && !tooltip) {
                closeAllHotspotTooltips();
            }
        });
    }
}

function toggleHotspotTooltip(id, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const targetHotspot = document.getElementById(`hotspot-${id}`);
    if (targetHotspot) {
        const isActive = targetHotspot.classList.contains('ahc-hotspot--active');
        
        closeAllHotspotTooltips();
        
        if (!isActive) {
            targetHotspot.classList.add('ahc-hotspot--active');
            const marker = targetHotspot.querySelector('.ahc-hotspot__marker');
            if (marker) {
                marker.setAttribute('aria-expanded', 'true');
            }
        }
    }
}

function closeAllHotspotTooltips() {
    const hotspots = document.querySelectorAll('.ahc-hotspot');
    hotspots.forEach(hotspot => {
        hotspot.classList.remove('ahc-hotspot--active');
        const marker = hotspot.querySelector('.ahc-hotspot__marker');
        if (marker) {
            marker.setAttribute('aria-expanded', 'false');
        }
    });
}

// ==========================================================================
// TRUE / FALSE (OA-05)
// ==========================================================================
function answerTrueFalse(chosen) {
    const correct = false; // la afirmación es un mito → la respuesta correcta es "Falso"
    const fb = document.getElementById('ahc-truefalse-feedback');
    const retry = document.getElementById('ahc-truefalse-retry');
    const btns = document.querySelectorAll('#ahc-truefalse .ahc-truefalse__btn');
    btns.forEach(b => { b.disabled = true; });
    const isRight = (chosen === correct);
    btns.forEach(b => {
        if (b.getAttribute('data-val') === String(correct)) b.classList.add('ahc-truefalse__btn--correct');
    });
    if (!isRight) {
        btns.forEach(b => { if (b.getAttribute('data-val') === String(chosen)) b.classList.add('ahc-truefalse__btn--incorrect'); });
    }
    fb.className = 'ahc-truefalse__feedback ' + (isRight ? 'ahc-truefalse__feedback--ok' : 'ahc-truefalse__feedback--ko');
    fb.textContent = isRight
        ? (AHCState.currentLanguage === 'es' ? '¡Exacto! El ritmo actual de calentamiento es causado directamente por la actividad humana.' : 'Exacte! El ritme actual d\'escalfament és causat directament per l\'activitat humana.')
        : (AHCState.currentLanguage === 'es' ? 'Cuidado. Existe un consenso científico absoluto de que el calentamiento global actual es acelerado por nuestras emisiones.' : 'Compte. Hi ha un consens científic absolut que l\'escalfament global actual és accelerat per les nostres emissions.');
    if (retry) retry.style.display = 'inline-block';
}
function resetTrueFalse() {
    const fb = document.getElementById('ahc-truefalse-feedback');
    const retry = document.getElementById('ahc-truefalse-retry');
    document.querySelectorAll('#ahc-truefalse .ahc-truefalse__btn').forEach(b => {
        b.disabled = false;
        b.classList.remove('ahc-truefalse__btn--correct', 'ahc-truefalse__btn--incorrect');
    });
    if (fb) { fb.textContent = ''; fb.className = 'ahc-truefalse__feedback'; }
    if (retry) retry.style.display = 'none';
}

// ==========================================================================
// FIND THE HOTSPOT (OA-07)
// ==========================================================================
function findEnergy(btn) {
    if (btn.disabled) return;
    const correct = btn.getAttribute('data-correct') === 'true';
    const fb = document.getElementById('ahc-find-feedback');
    const score = document.getElementById('ahc-find-score');
    if (correct) {
        btn.classList.add('ahc-find__item--correct');
        btn.disabled = true;
        AHCState.findFound++;
        if (score) score.textContent = AHCState.findFound + ' / 4';
        if (fb) {
            fb.className = 'ahc-find__feedback ahc-find__feedback--ok';
            fb.textContent = (AHCState.findFound === 4)
                ? (AHCState.currentLanguage === 'es' ? '🎉 ¡Has identificado las 4 fuentes renovables!' : '🎉 Has identificat les 4 fonts renovables!')
                : (AHCState.currentLanguage === 'es' ? '¡Excelente! Esta energía es clave para reducir nuestra huella de carbono.' : 'Excel·lent! Aquesta energia és clau per reduir la nostra petjada de carboni.');
        }
    } else {
        btn.classList.add('ahc-find__item--incorrect');
        if (fb) {
            fb.className = 'ahc-find__feedback ahc-find__feedback--ko';
            fb.textContent = AHCState.currentLanguage === 'es' ? 'El carbón es una fuente fósil contaminante, no renovable.' : 'El carbó és una font fòssil contaminant, no renovable.';
        }
        if (AHCState.findIncorrectTimeout) clearTimeout(AHCState.findIncorrectTimeout);
        AHCState.findIncorrectTimeout = setTimeout(() => btn.classList.remove('ahc-find__item--incorrect'), 600);
    }
}
function resetFind() {
    AHCState.findFound = 0;
    document.querySelectorAll('#ahc-find-grid .ahc-find__item').forEach(b => {
        b.classList.remove('ahc-find__item--correct', 'ahc-find__item--incorrect');
        b.disabled = false;
    });
    const fb = document.getElementById('ahc-find-feedback');
    if (fb) { fb.textContent = ''; fb.className = 'ahc-find__feedback'; }
    const score = document.getElementById('ahc-find-score');
    if (score) score.textContent = '0 / 4';
}

// ==========================================================================
// DRAG THE WORDS (OA-08)
// ==========================================================================
export function initDragWords() {
    const d = AHCState.dragWordsData[AHCState.currentLanguage];
    const bank = document.getElementById('ahc-dragwords-bank');
    const text = document.getElementById('ahc-dragwords-text');
    const score = document.getElementById('ahc-dragwords-score');
    if (!bank || !text) return;
    if (score) score.textContent = '';
    let html = '';
    d.segments.forEach((seg, i) => {
        html += seg.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        if (i < d.answers.length) html += `<span class="ahc-dragwords__blank" data-answer="${d.answers[i]}"></span>`;
    });
    text.innerHTML = html;
    bank.innerHTML = '';
    [...d.bank].map((w, idx) => ({ w, id: 'dw-' + idx })).sort(() => Math.random() - 0.5).forEach(o => {
        const el = document.createElement('span');
        el.className = 'ahc-dragword';
        el.textContent = o.w;
        el.id = o.id;
        el.draggable = true;
        el.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', o.id); el.classList.add('ahc-dragword--dragging'); });
        el.addEventListener('dragend', () => el.classList.remove('ahc-dragword--dragging'));
        bank.appendChild(el);
    });
    const zones = [...document.querySelectorAll('#ahc-dragwords-text .ahc-dragwords__blank'), bank];
    zones.forEach(z => {
        z.addEventListener('dragover', e => { e.preventDefault(); z.classList.add('ahc-dragwords__blank--over'); });
        z.addEventListener('dragleave', () => z.classList.remove('ahc-dragwords__blank--over'));
        z.addEventListener('drop', e => {
            e.preventDefault();
            z.classList.remove('ahc-dragwords__blank--over');
            const word = document.getElementById(e.dataTransfer.getData('text/plain'));
            if (!word) return;
            if (z.classList.contains('ahc-dragwords__blank') && z.firstChild) bank.appendChild(z.firstChild);
            z.appendChild(word);
            word.classList.remove('ahc-dragword--correct', 'ahc-dragword--incorrect');
        });
    });
}
function checkDragWords() {
    const d = AHCState.dragWordsData[AHCState.currentLanguage];
    let correct = 0;
    document.querySelectorAll('#ahc-dragwords-text .ahc-dragwords__blank').forEach(blank => {
        const word = blank.querySelector('.ahc-dragword');
        if (word && word.textContent.trim() === blank.getAttribute('data-answer')) {
            correct++; word.classList.add('ahc-dragword--correct'); word.classList.remove('ahc-dragword--incorrect');
        } else if (word) {
            word.classList.add('ahc-dragword--incorrect'); word.classList.remove('ahc-dragword--correct');
        }
    });
    const score = document.getElementById('ahc-dragwords-score');
    if (score) score.textContent = (AHCState.currentLanguage === 'es' ? 'Puntuación' : 'Puntuació') + ': ' + correct + ' / ' + d.answers.length;
}
function resetDragWords() { initDragWords(); }

// ==========================================================================
// ACCORDION (OA-09)
// ==========================================================================



// ==========================================================================
// QUESTION SET (OA-10)
// ==========================================================================
function getQuizQuestions() {
    return AHCState.currentLanguage === 'es' ? [
        { q: '¿Cuál de estos sectores genera más emisiones a nivel global?', options: ['Energía', 'Moda', 'Agricultura'], correct: 0 },
        { q: 'Plantar árboles es la única solución para frenar el cambio climático.', options: ['Verdadero', 'Falso'], correct: 1 }
    ] : [
        { q: 'Quin d\'aquests sectors genera més emissions a nivell global?', options: ['Energia', 'Moda', 'Agricultura'], correct: 0 },
        { q: 'Plantar arbres és l\'única solució per frenar el canvi climàtic.', options: ['Vertader', 'Fals'], correct: 1 }
    ];
}
export function initQuizSet() {
    AHCState.quizState = { idx: 0, score: 0, questions: getQuizQuestions() };
    renderQuizQuestion();
}
function renderQuizQuestion() {
    const body = document.getElementById('ahc-quizset-body');
    const prog = document.getElementById('ahc-quizset-progress');
    if (!body) return;
    const q = AHCState.quizState.questions[AHCState.quizState.idx];
    if (prog) prog.textContent = (AHCState.currentLanguage === 'es' ? 'Pregunta' : 'Pregunta') + ' ' + (AHCState.quizState.idx + 1) + ' / ' + AHCState.quizState.questions.length;
    body.innerHTML = `
        <div class="ahc-quizset__question">${q.q}</div>
        <div class="ahc-quizset__options">
            ${q.options.map((opt, i) => `<button class="ahc-quizset__opt" onclick="answerQuiz(${i})">${opt}</button>`).join('')}
        </div>
    `;
}
function answerQuiz(i) {
    const q = AHCState.quizState.questions[AHCState.quizState.idx];
    const opts = document.querySelectorAll('#ahc-quizset-body .ahc-quizset__opt');
    opts.forEach(o => { o.disabled = true; });
    const right = (i === q.correct);
    if (right) AHCState.quizState.score++;
    opts[i].classList.add(right ? 'ahc-quizset__opt--correct' : 'ahc-quizset__opt--incorrect');
    if (!right && opts[q.correct]) opts[q.correct].classList.add('ahc-quizset__opt--correct');
    if (AHCState.quizTimeout) clearTimeout(AHCState.quizTimeout);
    AHCState.quizTimeout = setTimeout(() => {
        AHCState.quizState.idx++;
        if (AHCState.quizState.idx < AHCState.quizState.questions.length) renderQuizQuestion();
        else renderQuizResult();
    }, 950);
}

function renderQuizResult() {
    const body = document.getElementById('ahc-quizset-body');
    const prog = document.getElementById('ahc-quizset-progress');
    const total = AHCState.quizState.questions.length;
    const pass = AHCState.quizState.score >= Math.ceil(total / 2);
    if (prog) prog.textContent = AHCState.currentLanguage === 'es' ? 'Resultado' : 'Resultat';
    
    // Clear and build the result programmatically
    body.innerHTML = `
        <div class="ahc-quizset__result ${pass ? 'ahc-quizset__result--pass' : 'ahc-quizset__result--fail'}">
            <div class="ahc-quizset__result-icon">${pass ? '🏆' : '🔁'}</div>
            <div class="ahc-quizset__result-score">${AHCState.quizState.score} / ${total}</div>
            <div class="ahc-quizset__result-msg">${pass
                ? (AHCState.currentLanguage === 'es' ? '¡Aprobado! Has superado la evaluación final.' : 'Aprovat! Has superat l\'avaluació final.')
                : (AHCState.currentLanguage === 'es' ? 'Necesitas al menos el 50%. ¡Inténtalo de nuevo!' : 'Necessites almenys el 50%. Torna-ho a provar!')}</div>
            <button class="btn-card" id="btn-quiz-retry">${AHCState.currentLanguage === 'es' ? 'Reintentar' : 'Reintentar'}</button>
        </div>
    `;

    // No inline event listener here due to modularity & circular dependency issues.
    // Event handling is delegated to events.js
}

export function resetQuizState() { 
    AHCState.quizState.idx = 0; 
    AHCState.quizState.score = 0; 
}


// Expose Activity functions to window for inline HTML onclick handlers
window.toggleCardFlip = toggleCardFlip;
window.changeCard = changeCard;
window.checkDragAndDropAnswers = checkDragAndDropAnswers;
window.resetDragAndDrop = resetDragAndDrop;
window.toggleVideoPlayback = toggleVideoPlayback;
window.triggerVideoStop = triggerVideoStop;
window.submitVideoAnswer = submitVideoAnswer;
window.toggleHotspotTooltip = toggleHotspotTooltip;
window.answerTrueFalse = answerTrueFalse;
window.resetTrueFalse = resetTrueFalse;
window.findEnergy = findEnergy;
window.resetFind = resetFind;
window.checkDragWords = checkDragWords;
window.resetDragWords = resetDragWords;
window.answerQuiz = answerQuiz;
window.renderQuizResult = renderQuizResult;
