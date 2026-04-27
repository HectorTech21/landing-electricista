/**
 * ============================================================
 * GLOBAL.JS
 * Funciones reutilizables y configuración global
 * ============================================================
 */

'use strict';

/**
 * IntersectionObserver para Scroll Reveal
 * Añade la clase 'revealed' cuando los elementos con clase 'reveal'
 * entran en el viewport, creando animaciones de entrada suaves.
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) return;

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -60px 0px', // Se activa 60px antes de que entre
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Dejamos de observar una vez revelado (efecto solo una vez)
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Header: añade sombra al hacer scroll
 * Mejora la percepción de profundidad cuando el header está fijo.
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Menú móvil
 * Toggle para abrir/cerrar el menú de navegación en dispositivos móviles.
 */
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('mobileNav');
    const navLinks = nav ? nav.querySelectorAll('a') : [];

    if (!toggle || !nav) return;

    function closeMenu() {
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('active');
        nav.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function openMenu() {
        toggle.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        nav.classList.add('active');
        nav.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Cerrar al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Cerrar al presionar Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMenu();
            toggle.focus();
        }
    });
}

/**
 * Actualiza el año en el footer
 */
function updateFooterYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

/**
 * Inicialización global al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initHeaderScroll();
    initMobileMenu();
    updateFooterYear();
});