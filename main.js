/* SOCC — Main JS */

// Navbar scroll
(function () {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    });
    const toggle = document.getElementById('mobile-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('open'));
        links.querySelectorAll('.nav-link').forEach(a =>
            a.addEventListener('click', () => links.classList.remove('open'))
        );
    }
})();

// Section reveal
(function () {
    const els = document.querySelectorAll('.section, .trust-strip');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
})();

// Language switch
(function () {
    const btn = document.getElementById('lang-btn');
    const dropdown = document.getElementById('lang-dropdown');
    const label = document.getElementById('lang-label');

    btn.addEventListener('click', e => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));

    dropdown.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
            const lang = b.dataset.lang;
            dropdown.querySelectorAll('button').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            label.textContent = lang.toUpperCase();
            dropdown.classList.remove('open');
            document.documentElement.setAttribute('data-lang', lang);
            applyI18n(lang);
        });
    });
})();

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        const t = document.querySelector(this.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

// Contact form
(function () {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.textContent = '...';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = 'Submitted!';
            btn.style.background = 'linear-gradient(135deg, #28ca41, #00c853)';
            setTimeout(() => { form.reset(); btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; }, 2500);
        }, 1200);
    });
})();
