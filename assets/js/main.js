// Extracted scripts for Passionis site
(function(){
    // Animate-on-scroll & scroll-top initialization
    try {
        const autoMark = ['section', '.service-card', '.portfolio-card', '.testimonial', '.client-card', '.vm-card', '.profile-section', '.why-us-card', '.logo-card', '.contact-form', '.portfolio-cta', '.hero-stats', 'header'];
        const isIconOrNumber = (node) => {
            if (!node || node.nodeType !== 1) return true;
            if (node.matches && node.matches('i, svg, .fa, .fas, .fab, .far')) return true;
            if (node.matches && (node.matches('.stat-number') || node.matches('.stat-label') || node.matches('.number') || node.matches('.metrics') || node.matches('.counter'))) return true;
            if (node.querySelector && node.querySelector('i, svg')) return true;
            if (node.classList && node.classList.contains('no-animate')) return true;
            return false;
        };
        autoMark.forEach(sel => document.querySelectorAll(sel).forEach(el => {
            if (!isIconOrNumber(el)) el.classList.add('animate-on-scroll');
        }));

        const observer = new IntersectionObserver((entries)=>{
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('in-view');
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

        const btn = document.createElement('button');
        btn.className = 'scroll-top';
        btn.setAttribute('aria-label', 'Scroll to top');
        btn.title = 'Top';
        btn.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
        document.body.appendChild(btn);

        const toggleBtn = () => { if (window.scrollY > 220) btn.classList.add('show-scroll'); else btn.classList.remove('show-scroll'); };
        window.addEventListener('scroll', toggleBtn, { passive: true });
        toggleBtn();

        btn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

        const mo = new MutationObserver(muts => {
            muts.forEach(m => m.addedNodes && m.addedNodes.forEach(n => {
                if (n.nodeType === 1 && n.matches && n.matches('.animate-on-scroll')) observer.observe(n);
                if (n.querySelectorAll) n.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
            }));
        });
        mo.observe(document.body, { childList: true, subtree: true });
    } catch (err) { console.warn('Animate-on-scroll init failed', err) }
})();

// Google Analytics loader (placeholder) — keep as-is but only loads if GA ID is set in HTML
(function(){
    var GA_ID = 'G-XXXXXXXXXX';
    if (GA_ID && GA_ID.indexOf('G-') === 0) {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);} window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', GA_ID);
    }
})();

// DOM-ready handlers: language, theme, contact form, smooth scroll, card clicks, menu toggle
document.addEventListener('DOMContentLoaded', function(){
    // Language toggle
    let currentLang = localStorage.getItem('lang') || 'en';
    applyLanguage(currentLang);

    const langToggleEl = document.getElementById('lang-toggle');
    if (langToggleEl) langToggleEl.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('lang', currentLang);
        applyLanguage(currentLang);
        updateLangButton();
    });

    function applyLanguage(lang) {
        document.querySelectorAll('.nav-en, .nav-ar').forEach(el => {
            el.style.display = (lang === 'en' && el.classList.contains('nav-en')) ||
                               (lang === 'ar' && el.classList.contains('nav-ar'))
                               ? 'inline' : 'none';
        });
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }

    function updateLangButton() {
        const btn = document.getElementById('lang-toggle');
        if (!btn) return;
        btn.textContent = currentLang === 'en' ? 'العربية' : 'English';
    }
    updateLangButton();

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const t = document.getElementById('theme-toggle');
        if (!t) return;
        t.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = currentLang === 'ar' ? 'شكرًا لتواصلك معنا — سنعود إليك قريبًا!' : 'Thank you! We will respond soon.';
        alert(msg);
        e.target.reset();
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Service / portfolio card headings open Drive (if clicked)
    document.querySelectorAll('.portfolio-card, .service-card').forEach(card => {
        card.addEventListener('click', () => {
            window.open('https://drive.google.com/drive/folders/11TDR1D6Da228q3xs4dQMefzCrHDRy3mX?usp=sharing', '_blank');
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => nav.classList.toggle('active'));
    }

    // Animated counters for hero stats
    (function setupCounters(){
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length) return;

        const animate = (el) => {
            if (el.__animated) return;
            el.__animated = true;
            const targetRaw = el.getAttribute('data-target') || el.textContent || '0';
            const prefix = el.getAttribute('data-prefix') || '';
            const target = parseInt(targetRaw.toString().replace(/[^0-9]/g, ''), 10) || 0;
            const duration = 1200; // ms
            const start = performance.now();
            const startVal = 0;
            const step = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const value = Math.floor(startVal + (target - startVal) * progress);
                el.textContent = prefix + value.toLocaleString();
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        // Use IntersectionObserver to animate when visible
        try {
            const obs = new IntersectionObserver((entries, o) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        animate(el);
                        o.unobserve(el);
                    }
                });
            }, { threshold: 0.3 });
            counters.forEach(c => obs.observe(c));
        } catch (err) {
            // Fallback: animate immediately
            counters.forEach(c => animate(c));
        }
    })();

});
