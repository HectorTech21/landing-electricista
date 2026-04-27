/**
 * ============================================================
 * INDEX.JS
 * Funcionalidades específicas de la landing page:
 * - Render de reseñas desde array
 * - FAQ acordeón
 * - Configuración de botones WhatsApp
 * ============================================================
 */

'use strict';

/**
 * Datos de reseñas de clientes
 * Array de objetos que alimenta la sección de reseñas.
 * En un entorno real, esto podría venir de una API o CMS.
 */
const reviewsData = [
    {
        name: 'María García',
        initials: 'MG',
        comment: 'Llamé a las 2 de la mañana por un cortocircuito en casa. En 25 minutos estaban aquí. Técnico muy profesional y precio justo. ¡Recomendadísimos!',
        stars: 5
    },
    {
        name: 'Carlos López',
        initials: 'CL',
        comment: 'Me renovaron todo el cuadro eléctrico de la vivienda. Trabajo impecable, cumplieron plazos y el precio fue el acordado. Muy contento.',
        stars: 5
    },
    {
        name: 'Ana Martínez',
        initials: 'AM',
        comment: 'Servicio rapidísimo. Tuve una avería un sábado por la tarde y en menos de una hora estaba solucionado. Técnicos muy amables.',
        stars: 5
    },
    {
        name: 'Javier Ruiz',
        initials: 'JR',
        comment: 'Instalaron luces LED en todo mi local. Asesoramiento excelente y acabado profesional. Ahorro notable en la factura.',
        stars: 5
    },
    {
        name: 'Laura Sánchez',
        initials: 'LS',
        comment: 'Presupuesto gratis y muy detallado. Se ajustaron a lo que necesitaba sin intentar vender más. Honestidad y buen trabajo.',
        stars: 4
    },
    {
        name: 'Pedro Fernández',
        initials: 'PF',
        comment: 'Me atendieron en pleno festivo. El técnico identificó el problema al instante. Muy eficientes. Los tengo guardados en favoritos.',
        stars: 5
    }
];

/**
 * Renderiza las reseñas en el grid de reseñas.
 * Crea cards con estrellas, comentario y avatar del cliente.
 */
function renderReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    // Limpiar el grid por si acaso
    reviewsGrid.innerHTML = '';

    reviewsData.forEach(review => {
        const starsHTML = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);

        const card = document.createElement('article');
        card.className = 'review-card reveal';
        card.innerHTML = `
            <div class="review-stars" aria-label="${review.stars} de 5 estrellas">${starsHTML}</div>
            <p class="review-text">"${escapeHTML(review.comment)}"</p>
            <div class="review-author">
                <div class="review-avatar" aria-hidden="true">${review.initials}</div>
                <span class="review-name">${escapeHTML(review.name)}</span>
            </div>
        `;

        reviewsGrid.appendChild(card);
    });

    // Re-inicializar el ScrollReveal para las nuevas cards de reseñas
    // (el observer en global.js solo procesa elementos existentes al cargar,
    // así que necesitamos observar los nuevos elementos manualmente o reiniciar)
    initScrollRevealForNewElements();
}

/**
 * Inicializa el acordeón de FAQ
 * Comportamiento: al hacer clic en una pregunta, se abre/cierra su respuesta.
 * Solo una pregunta puede estar abierta a la vez (acordeón simple).
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!questionBtn || !answer) return;

        questionBtn.addEventListener('click', () => {
            const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

            // Cerrar todas las demás respuestas
            faqItems.forEach(otherItem => {
                const otherBtn = otherItem.querySelector('.faq-question');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherBtn && otherAnswer && otherBtn !== questionBtn) {
                    otherBtn.setAttribute('aria-expanded', 'false');
                    otherAnswer.setAttribute('aria-hidden', 'true');
                }
            });

            // Toggle del item actual
            if (isExpanded) {
                questionBtn.setAttribute('aria-expanded', 'false');
                answer.setAttribute('aria-hidden', 'true');
            } else {
                questionBtn.setAttribute('aria-expanded', 'true');
                answer.setAttribute('aria-hidden', 'false');
            }
        });
    });
}

/**
 * Configuración de botones WhatsApp
 * Personaliza el mensaje predefinido de los enlaces de WhatsApp.
 * El mensaje ya está codificado en los enlaces HTML, pero aquí se 
 * pueden añadir funcionalidades adicionales como tracking.
 */
function setupWhatsAppButtons() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Aquí se podría añadir tracking de conversión
            // Ejemplo: gtag('event', 'click_whatsapp', {...});
            // Por ahora, el comportamiento nativo del enlace continúa.

            // Opcional: logging para depuración
            if (window.console && typeof console.log === 'function') {
                console.log('WhatsApp click registrado');
            }
        });
    });
}

/**
 * Configura los enlaces de teléfono para tracking
 */
function setupPhoneButtons() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');

    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Tracking de llamada (placeholder)
            if (window.console && typeof console.log === 'function') {
                console.log('Llamada telefónica registrada');
            }
        });
    });
}

/**
 * Permite que los nuevos elementos con clase 'reveal' añadidos dinámicamente
 * también se activen con el IntersectionObserver.
 * Como el observer en global.js ya se ejecutó, volvemos a observar
 * los elementos no observados.
 */
function initScrollRevealForNewElements() {
    const revealElements = document.querySelectorAll('.reveal:not(.revealed)');
    if (!revealElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Utilidad: escapa caracteres HTML para prevenir XSS
 * @param {string} str - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    initFAQAccordion();
    setupWhatsAppButtons();
    setupPhoneButtons();
});