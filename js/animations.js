/* =========================================================================
   animations.js — GSAP (somente animações que NÃO escondem conteúdo)
   Entrada do hero, parallax sutil, progress bars, counter de idade,
   micro-interações de hover. Sem scroll reveal — tudo visível de cara.
   ========================================================================= */

(function initAnimations() {
    if (typeof gsap === 'undefined') {
        console.warn('[animations] GSAP não carregou.');
        return;
    }

    if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ================= HERO: entrada sequencial (só no load) =================
    if (!prefersReducedMotion) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
            .from('.hero-avatar', { opacity: 0, scale: 0.5, duration: 1.1 }, 0)
            .from('.hero-label', { opacity: 0, y: 20, duration: 0.7 }, 0.15)
            .from('.hero-title', { opacity: 0, y: 40, duration: 1.1 }, 0.3)
            .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.9 }, 0.55)
            .from('.hero-cta > *', { opacity: 0, y: 24, duration: 0.8, stagger: 0.12 }, 0.75)
            .from('.hero-social > *', { opacity: 0, y: 20, scale: 0.8, duration: 0.6, stagger: 0.08 }, 0.95)
            .from('.nav-container > *', { opacity: 0, y: -20, duration: 0.7, stagger: 0.08 }, 0.1);
    }

    if (!window.ScrollTrigger) return;

    // ================= PROGRESS BARS (Habilidades) =================
    gsap.utils.toArray('.progress-fill').forEach((bar) => {
        const width = bar.getAttribute('data-width');
        gsap.fromTo(bar,
            { width: 0 },
            {
                width: width,
                duration: 1.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: bar,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // ================= CONTADOR DE IDADE =================
    const ageEl = document.getElementById('user-age');
    if (ageEl && !prefersReducedMotion) {
        const targetAge = parseInt(ageEl.dataset.target || ageEl.textContent || '0', 10);
        if (targetAge > 0) {
            const counter = { val: 0 };
            gsap.to(counter, {
                val: targetAge,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: ageEl,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                },
                onUpdate: () => {
                    ageEl.textContent = Math.floor(counter.val);
                }
            });
        }
    }

    // ================= PARALLAX SUTIL NO HERO =================
    if (!prefersReducedMotion) {
        gsap.to('.hero-avatar', {
            y: -60,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // ================= MICROINTERAÇÕES: card hover lift =================
    document.querySelectorAll('.glass-hover').forEach((card) => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { scale: 1.02, duration: 0.35, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { scale: 1, duration: 0.35, ease: 'power2.out' });
        });
    });

    // ================= MICROINTERAÇÕES: ícones sociais =================
    document.querySelectorAll('.social-icon').forEach((icon) => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                rotate: -8,
                duration: 0.3,
                ease: 'back.out(2)'
            });
        });
        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, { rotate: 0, duration: 0.3 });
        });
    });

    // ================= REFRESH quando tudo carregar =================
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
})();
