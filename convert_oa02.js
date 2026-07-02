const fs = require('fs');
let content = fs.readFileSync('ui.js', 'utf8');

const targetStr = `            // Render high-performance interactive Drag and Drop component
            modalOaBody.innerHTML = \`
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    \${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\\'activitat'}: \${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;">
                    \${AHCState.currentLanguage === 'es' 
                        ? 'Clasifica los elementos arrastrándolos al alcance correcto (Alcance 1, 2 o 3):' 
                        : 'Classifica els elements arrossegant-los a l\\'abast correcte (Abast 1, 2 o 3):'}
                </p>
                
                <div class="ahc-drag-drop">
                    <!-- Draggable Elements Source Panel -->
                    <div class="ahc-drag-drop__draggables" id="ahc-draggables-container">
                        <!-- Filled by JS -->
                    </div>
                    
                    <!-- Dropzones Grid -->
                    <div class="ahc-drag-drop__dropzones">
                        <!-- Zone 1: Scope 1 -->
                        <div class="ahc-dropzone" id="zone-scope-1">
                            <div class="ahc-dropzone__title">
                                \${AHCState.currentLanguage === 'es' ? 'Alcance 1 (Scope 1)' : 'Abast 1 (Scope 1)'}
                            </div>
                            <div class="ahc-dropzone__subtitle">
                                \${AHCState.currentLanguage === 'es' ? 'Emisiones directas (combustibles)' : 'Emissions directes (combustibles)'}
                            </div>
                            <div class="ahc-dropzone__list" id="list-scope-1"></div>
                        </div>
                        
                        <!-- Zone 2: Scope 2 -->
                        <div class="ahc-dropzone" id="zone-scope-2">
                            <div class="ahc-dropzone__title">
                                \${AHCState.currentLanguage === 'es' ? 'Alcance 2 (Scope 2)' : 'Abast 2 (Scope 2)'}
                            </div>
                            <div class="ahc-dropzone__subtitle">
                                \${AHCState.currentLanguage === 'es' ? 'Emisiones indirectas por energía comprada' : 'Emissions indirectes per energia comprada'}
                            </div>
                            <div class="ahc-dropzone__list" id="list-scope-2"></div>
                        </div>
                        
                        <!-- Zone 3: Scope 3 -->
                        <div class="ahc-dropzone" id="zone-scope-3">
                            <div class="ahc-dropzone__title">
                                \${AHCState.currentLanguage === 'es' ? 'Alcance 3 (Scope 3)' : 'Abast 3 (Scope 3)'}
                            </div>
                            <div class="ahc-dropzone__subtitle">
                                \${AHCState.currentLanguage === 'es' ? 'Cadena de valor y viajes corporativos' : 'Cadena de valor i viatges corporatius'}
                            </div>
                            <div class="ahc-dropzone__list" id="list-scope-3"></div>
                        </div>
                    </div>
                    
                    <!-- Controls and Evaluation Score -->
                    <div class="ahc-drag-drop__actions">
                        <button class="btn-card ahc-drag-drop__btn" onclick="resetDragAndDrop()">
                            \${AHCState.currentLanguage === 'es' ? 'Reiniciar' : 'Reiniciar'}
                        </button>
                        <span class="ahc-drag-drop__score" id="ahc-drag-score"></span>
                        <button class="btn-card ahc-drag-drop__btn" onclick="checkDragAndDropAnswers()">
                            \${AHCState.currentLanguage === 'es' ? 'Comprobar' : 'Comprovar'}
                        </button>
                    </div>
                </div>
            \`;`;

const replacementStr = `            // Render high-performance interactive Drag and Drop component
            modalOaBody.innerHTML = '';
            const fragment = document.createDocumentFragment();
            const isEs = AHCState.currentLanguage === 'es';

            fragment.appendChild(el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
                (isEs ? 'Tipo de actividad: ' : 'Tipus d\\'activitat: ') + data.type
            ));

            fragment.appendChild(el('p', { style: 'font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;' }, 
                isEs ? 'Clasifica los elementos arrastrándolos al alcance correcto (Alcance 1, 2 o 3):' 
                     : 'Classifica els elements arrossegant-los a l\\'abast correcte (Abast 1, 2 o 3):'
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
            modalOaBody.appendChild(fragment);`;

content = content.replace(targetStr, replacementStr);
fs.writeFileSync('ui.js', content);
console.log('Replaced OA-02');
