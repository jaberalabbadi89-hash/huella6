const fs = require('fs');
let content = fs.readFileSync('ui.js', 'utf8');

const targetStr = `            // Render high-performance interactive Video Player simulation
            modalOaBody.innerHTML = \`
                <p style="margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;">
                    \${AHCState.currentLanguage === 'es' ? 'Tipo de actividad' : 'Tipus d\\'activitat'}: \${data.type}
                </p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 15px;">
                    \${AHCState.currentLanguage === 'es' 
                        ? 'Simulación interactiva del video explicativo. Responde correctamente a las preguntas para evitar penalizaciones de tiempo.' 
                        : 'Simulació interactiva del vídeo explicatiu. Respon correctament a les preguntes per evitar penalitzacions de temps.'}
                </p>
                
                <div class="ahc-player" id="ahc-video-player">
                    <div class="ahc-player__screen" id="ahc-player-screen">
                        <div class="ahc-player__video-mock">
                            <div class="ahc-player__play-icon" id="ahc-video-play-icon">▶</div>
                            <div class="ahc-player__time-overlay" id="ahc-video-time">00:00</div>
                            <div class="ahc-player__scene-label" id="ahc-video-scene">
                                \${AHCState.currentLanguage === 'es' ? 'Explicación Inicial' : 'Explicació Inicial'}
                            </div>
                        </div>
                        
                        <!-- Question overlay card -->
                        <div class="ahc-player__overlay ahc-player__overlay--hidden" id="ahc-player-overlay">
                            <div class="ahc-player__question-card">
                                <div class="ahc-player__question-title" id="ahc-video-question"></div>
                                <div class="ahc-player__options" id="ahc-video-options"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="ahc-player__controls">
                        <button class="btn-card ahc-player__btn-play" id="ahc-video-btn-play" onclick="toggleVideoPlayback()">Play</button>
                        <div class="ahc-player__timeline">
                            <div class="ahc-player__progress-bar">
                                <div class="ahc-player__progress" id="ahc-video-progress" style="width: 0%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            \`;`;

const replacementStr = `            // Render high-performance interactive Video Player simulation
            modalOaBody.innerHTML = '';
            const fragment = document.createDocumentFragment();
            const isEs = AHCState.currentLanguage === 'es';

            fragment.appendChild(el('p', { style: 'margin-bottom: 15px; color: var(--ahc-color-primary-green); font-weight: 700;' }, 
                (isEs ? 'Tipo de actividad: ' : 'Tipus d\\'activitat: ') + data.type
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
            modalOaBody.appendChild(fragment);`;

content = content.replace(targetStr, replacementStr);
fs.writeFileSync('ui.js', content);
console.log('Replaced OA-03');
