/* =========================================================================
   main.js — Interações core
   Typewriter, theme toggle, hambúrguer, idade, ano do footer, smooth scroll
   ========================================================================= */

(function () {
    'use strict';

    // ===================== TYPEWRITER =====================
    // ✏️ PERSONALIZE: edite as frases abaixo para refletir quem você é
    const phrases = [
        'Estudante de Tecnologia',
        'Desenvolvedor em Formação',
        'Entusiasta de Sistemas Linux',
        'Apaixonado por Criar'
    ];

    const textElement = document.getElementById('typewriter');
    if (textElement) {
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                setTimeout(type, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, 400);
            } else {
                setTimeout(type, isDeleting ? 40 : 85);
            }
        }
        setTimeout(type, 1600); // delay pra começar depois da animação do hero
    }

    // ===================== CÁLCULO DE IDADE =====================
    // ✏️ PERSONALIZE: ajuste birthYear, birthMonth (1-12) e birthDay
    const birthYear = 2006;
    const birthMonth = 10;
    const birthDay = 26;

    (function calcAge() {
        const today = new Date();
        let age = today.getFullYear() - birthYear;
        const hadBirthday =
            today.getMonth() + 1 > birthMonth ||
            (today.getMonth() + 1 === birthMonth && today.getDate() >= birthDay);
        if (!hadBirthday) age--;

        const ageEl = document.getElementById('user-age');
        if (ageEl) {
            ageEl.dataset.target = age;
            ageEl.textContent = age; // fallback caso GSAP não rode
        }
    })();

    // ===================== ANO DINÂMICO NO FOOTER =====================
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ===================== THEME TOGGLE =====================
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = themeBtn && themeBtn.querySelector('i');
    const body = document.body;

    // Detecta preferência salva
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.setAttribute('data-theme', 'light');
        if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isLight = body.getAttribute('data-theme') === 'light';
            if (isLight) {
                body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                if (themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon');
            } else {
                body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }

    // ===================== MENU HAMBÚRGUER =====================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');

    if (hamburgerBtn && mobileOverlay) {
        const hamIcon = hamburgerBtn.querySelector('i');

        const closeOverlay = () => {
            mobileOverlay.classList.remove('open');
            if (hamIcon) hamIcon.classList.replace('fa-xmark', 'fa-bars');
            document.body.classList.remove('no-scroll');
        };

        hamburgerBtn.addEventListener('click', () => {
            const isOpen = mobileOverlay.classList.toggle('open');
            if (isOpen) {
                if (hamIcon) hamIcon.classList.replace('fa-bars', 'fa-xmark');
                document.body.classList.add('no-scroll');
            } else {
                closeOverlay();
            }
        });

        mobileOverlay.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', closeOverlay);
        });

        // ESC fecha
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileOverlay.classList.contains('open')) {
                closeOverlay();
            }
        });
    }

    // ===================== SMOOTH SCROLL (nativo, mas corrige offset do nav) =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#' || href === '') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 60;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        });
    });

    // ===================== NAV BACKDROP SCROLL =====================
    const nav = document.querySelector('nav');
    if (nav) {
        const onScroll = () => {
            if (window.scrollY > 40) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // (Reveal por scroll foi removido — todo conteúdo é visível de cara.)
})();
