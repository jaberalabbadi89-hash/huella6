import { setLanguage, viewFicha, closeModal, toggleAccordion } from './ui.js';
import { resetQuizState } from './script.js';

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'btn-quiz-retry') {
        resetQuizState();
        viewFicha('OA-10');
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // 1. UI BUTTON EVENT LISTENERS
    // -------------------------------------------------------------
    const btnEs = document.getElementById('btn-lang-es');
    if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
    
    const btnCa = document.getElementById('btn-lang-ca');
    if (btnCa) btnCa.addEventListener('click', () => setLanguage('ca'));

    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal());

    for (let i = 1; i <= 10; i++) {
        const idNum = String(i).padStart(2, '0');
        const cardBtn = document.getElementById('card-btn-' + idNum);
        if (cardBtn) {
            cardBtn.addEventListener('click', () => viewFicha('OA-' + idNum));
        }
    }

    // -------------------------------------------------------------
    // 2. MODAL CLICK OUTSIDE
    // -------------------------------------------------------------
    const dialog = document.getElementById("ficha-modal");
    if (dialog) {
        dialog.addEventListener("click", (event) => {
            const card = dialog.querySelector(".modal-card");
            if (card) {
                const rect = card.getBoundingClientRect();
                const isInCard =
                    rect.top <= event.clientY &&
                    event.clientY <= rect.top + rect.height &&
                    rect.left <= event.clientX &&
                    event.clientX <= rect.left + rect.width;
                if (!isInCard) {
                    closeModal();
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 3. GLOBAL EVENT DELEGATION
    // -------------------------------------------------------------
    document.addEventListener('click', (event) => {
        // Accordion headers (can be dynamically rendered)
        const accordionHeader = event.target.closest('.ahc-accordion__header');
        if (accordionHeader) {
            toggleAccordion(accordionHeader);
        }
    });

    // -------------------------------------------------------------
    // 4. INTERSECTION OBSERVER FOR FADE-IN-UP CARDS
    // -------------------------------------------------------------
    const courseCards = document.querySelectorAll('.course-card');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    courseCards.forEach(card => {
        cardObserver.observe(card);
    });

    // -------------------------------------------------------------
    // 4. INITIALIZE APP
    // -------------------------------------------------------------
    setLanguage('es');
});
