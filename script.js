/* ==========================================================
   EDIT ME — fill these in and the page updates itself.
   Anything left empty is hidden automatically (no dead links).
   ========================================================== */
const CONFIG = {
    testflightUrl: 'https://testflight.apple.com/join/p6re8Ept',
    linkedin:     '',   // e.g. 'https://www.linkedin.com/in/yourname'
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- apply config ---------- */
document.querySelectorAll('[data-config]').forEach(el => {
    const value = CONFIG[el.dataset.config];
    if (el.tagName === 'A') {
        if (value) {
            el.href = value;
        } else {
            (el.closest('[data-config-row]') || el).remove();
        }
    } else if (value) {
        el.textContent = value;
    }
});

/* ---------- nav ---------- */
const nav       = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* active section highlight */
const linkFor = id => navLinks.querySelector(`a[href="#${id}"]`);
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const link = linkFor(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
            navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            link.classList.add('active');
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));

/* ---------- terminal ---------- */
const termLines = [
    ['cmd', 'whoami'],
    ['out', 'yousuf amr ibrahim'],
    ['cmd', 'cat profile.txt'],
    ['kv',  'role     ', 'student · iOS developer'],
    ['kv',  'building ', 'YoNotes → TestFlight beta'],
    ['kv',  'built    ', 'smoke wind tunnel'],
    ['kv',  'karate   ', 'black belt (shodan) · 12+ yrs'],
    ['kv',  'typing   ', '150+ wpm'],
    ['kv',  'cube     ', '3×3 in 20–25s'],
    ['kv',  'next     ', 'Aerospace Engineering'],
    ['cmd', ''],
];

const termBody = document.getElementById('termBody');
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function renderLine([type, a, b]) {
    if (type === 'cmd') return `<span class="p">$</span> <span class="v">${esc(a)}</span>`;
    if (type === 'out') return `<span class="v">${esc(a)}</span>`;
    return `<span class="k">${esc(a)}</span><span class="v">${esc(b)}</span>`;
}

if (reduceMotion) {
    termBody.innerHTML = termLines.map(renderLine).join('\n') + '<span class="caret"></span>';
} else {
    let done = [];
    let i = 0;
    const caret = '<span class="caret"></span>';

    const next = () => {
        if (i >= termLines.length) return;
        const line = termLines[i];
        if (line[0] === 'cmd' && line[1]) {
            // type commands character by character
            let c = 0;
            const typeChar = () => {
                const partial = renderLine(['cmd', line[1].slice(0, c)]);
                termBody.innerHTML = [...done, partial].join('\n') + caret;
                if (c++ < line[1].length) {
                    setTimeout(typeChar, 55 + Math.random() * 60);
                } else {
                    done.push(renderLine(line)); i++;
                    setTimeout(next, 320);
                }
            };
            typeChar();
        } else {
            done.push(renderLine(line)); i++;
            termBody.innerHTML = done.join('\n') + (i < termLines.length ? '' : caret);
            if (i === termLines.length) {
                termBody.innerHTML = done.slice(0, -1).join('\n') + '\n<span class="p">$</span> ' + caret;
            }
            setTimeout(next, line[0] === 'kv' ? 110 : 260);
        }
    };
    setTimeout(next, 600);
}

/* ---------- GitHub-style activity grid (decorative) ---------- */
const ghGrid = document.getElementById('ghGrid');
if (ghGrid) {
    let seed = 7;
    const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let n = 0; n < 100; n++) {
        const cell = document.createElement('i');
        const r = rand();
        cell.className = r > .82 ? 'l3' : r > .6 ? 'l2' : r > .38 ? 'l1' : '';
        ghGrid.appendChild(cell);
    }
}

/* ---------- scroll reveal ---------- */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const group = [...entry.target.parentElement.children].filter(el => el.classList.contains('reveal'));
        const delay = Math.max(0, group.indexOf(entry.target)) * 90;
        setTimeout(() => entry.target.classList.add('visible'), reduceMotion ? 0 : delay);
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbCap    = document.getElementById('lbCap');

document.querySelectorAll('.zoom').forEach(btn => {
    btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        lbImg.src = btn.dataset.full;
        lbImg.alt = img ? img.alt : '';
        lbCap.textContent = btn.dataset.caption || '';
        lightbox.showModal();
    });
});
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

/* ---------- YouTube (loads only when clicked) ---------- */
document.querySelectorAll('.video-facade').forEach(btn => {
    btn.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
        iframe.title = btn.getAttribute('aria-label').replace('Play video: ', '');
        iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        btn.replaceWith(iframe);
    });
});
