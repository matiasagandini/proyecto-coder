// Revelar al hacer scroll
(() => {
    const elementos = Array.from(document.querySelectorAll('.revelar'));
    if (!('IntersectionObserver' in window)) {
        elementos.forEach(el => el.classList.add('es-visible'));
        return;
    }
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('es-visible'); });
    }, { threshold: 0.2 });
    elementos.forEach(el => obs.observe(el));
})();

// Fade-in
(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add('page-loaded');
    });
})();