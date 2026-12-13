/* =========================================
   THANIIQ - WEBSITE FUNCTIONALITY
========================================= */

const config = window.THANI;

const $ = (id) => document.getElementById(id);


/* =========================================
   APPLY WEBSITE CONFIGURATION
========================================= */

function applyConfig() {

    Object.entries(config.colors).forEach(([key, value]) => {

        document.documentElement.style.setProperty(
            '--' + key,
            value
        );

    });

    const glow = config.glow || {};

    const root = document.documentElement.style;

    root.setProperty(
        '--glow-white',
        glow.white || '#ffffff'
    );

    root.setProperty(
        '--glow-gold',
        glow.gold || '#ffe29a'
    );

    root.setProperty(
        '--glow-speed',
        Math.max(1, Number(glow.seconds) || 5) + 's'
    );

    document.querySelector('.shape').classList.toggle(
        'glow-off',
        glow.enabled === false
    );

    $('logo').src = config.images.logo;

    $('device').src = config.images.device;

    ['eyebrow', 'headline', 'intro'].forEach(key => {

        $(key).textContent = config[key];

    });

    $('year').textContent = new Date().getFullYear();

}


/* =========================================
   WEBSITE ICONS
========================================= */

const icons = {

    megaphone: `
        <path d="M3 10v4h4l11 5V5L7 10H3z
                 M7 14l2 6h3l-2-5
                 M21 9v6"/>
    `,

    menu: `
        <rect x="3" y="3"
              width="18" height="18" rx="3"/>
        <path d="M7 8h1m3 0h6
                 M7 12h1m3 0h6
                 M7 16h1m3 0h6"/>
    `,

    cart: `
        <path d="M2 3h3l3 13h11l3-9H6"/>
        <circle cx="9" cy="21" r="1"/>
        <circle cx="18" cy="21" r="1"/>
    `

};


/* =========================================
   CREATE HTML ELEMENTS
========================================= */

function element(tag, text, className) {

    const node = document.createElement(tag);

    if (text !== undefined) {

        node.textContent = text;

    }

    if (className) {

        node.className = className;

    }

    return node;

}


/* =========================================
   HERO BENEFITS
========================================= */

function renderBenefits() {

    config.benefits.forEach(
        ([icon, title, description]) => {

            const item = element(
                'div',
                undefined,
                'benefit'
            );

            const svg = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'svg'
            );

            svg.setAttribute(
                'viewBox',
                '0 0 24 24'
            );

            svg.setAttribute(
                'aria-hidden',
                'true'
            );

            svg.innerHTML = icons[icon] || '';

            const copy = element('div');

            copy.append(
                element('strong', title),
                element('small', description)
            );

            item.append(svg, copy);

            $('benefits').append(item);

        }
    );

}


/* =========================================
   FEATURE CARDS
========================================= */

function renderCards(id, items) {

    const target = $(id);

    if (!target) return;

    items.forEach(([title, description]) => {

        const card = element(
            'article',
            undefined,
            'tile'
        );

        card.append(
            element('h3', title),
            element('p', description)
        );

        target.append(card);

    });

}


/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

function renderFAQ() {

    config.faq.forEach(([question, answer]) => {

        const item = element('details');

        item.append(
            element('summary', question),
            element('p', answer)
        );

        $('questions').append(item);

    });

}


/* =========================================
   ORDER & DEMO ACTIONS
========================================= */

function openAction(type) {

    if (type === 'order') {

        $('pricing').scrollIntoView({

            behavior: matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'

        });

        return;

    }

    const url = config.demoUrl;

    if (url) {

        window.location.href = url;

        return;

    }

    $('dialog-title').textContent =
        'Watch Demo — preview';

    $('dialog-text').textContent =
        'A product demonstration video has not been added yet. Set demoUrl in config.js when it is ready.';

    $('preview-dialog').showModal();

}


/* =========================================
   NAVIGATION & WEBSITE EVENTS
========================================= */

function bindEvents() {

    const menu = document.querySelector(
        '.menu-toggle'
    );

    const nav = $('navigation');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        menu.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            link.classList.add('active');
            setMenu(false);
        });
    });
    document.querySelectorAll('[data-order]').forEach(button => {
        button.addEventListener('click', () => { setMenu(false); openAction('order'); });
    });
    $('cart-tab').addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false); menu.focus();
        }
    });
    matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

    $('demo-button').addEventListener(
        'click',
        () => openAction('demo')
    );

    document.querySelector('.close')
        .addEventListener('click', () => {

            $('preview-dialog').close();

        });

    $('dialog-done').addEventListener(
        'click',
        () => $('preview-dialog').close()
    );

}


/* =========================================
   THANIIQ PREMIUM SETUP ANIMATION
========================================= */

/* =========================================
   INITIALIZE COMPLETE WEBSITE
========================================= */

applyConfig();

renderBenefits();

renderCards(
    'feature-cards',
    config.features
);

renderFAQ();

bindEvents();

