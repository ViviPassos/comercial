// ── PRELOADER ──
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 2000);
});

// ── HAMBURGER ──
const ham = document.getElementById('hamburger');
const navEl = document.getElementById('navLinks');
ham.addEventListener('click', () => navEl.classList.toggle('open'));
navEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navEl.classList.remove('open')));

// ── REVEAL ON SCROLL ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── ACTIVE NAV ──
const secs = document.querySelectorAll('section[id]');
const nas = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 80) cur = s.id; });
  nas.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
});

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── LANGUAGE SWITCHER ──
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');
const langOptions = document.querySelectorAll('.lang-option');
let currentLang = 'pt';

langBtn.addEventListener('click', e => {
  e.stopPropagation();
  langDropdown.classList.toggle('open');
});
document.addEventListener('click', () => langDropdown.classList.remove('open'));

langOptions.forEach(opt => {
  opt.addEventListener('click', () => {
    const lang = opt.dataset.lang;
    if (lang === currentLang) { langDropdown.classList.remove('open'); return; }
    currentLang = lang;
    langBtn.textContent = lang.toUpperCase();
    langOptions.forEach(o => o.classList.toggle('active', o.dataset.lang === lang));
    langDropdown.classList.remove('open');
    applyLang(lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  });
});

function applyLang(lang) {
  document.querySelectorAll('[data-pt],[data-en]').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (val !== null) {
      if (el.children.length === 0) el.textContent = val;
      else el.innerHTML = val;
    }
  });
  document.title = lang === 'pt'
    ? 'Vitoria Maria — Desenvolvedora Web Freelancer'
    : 'Vitoria Maria — Freelance Web Developer';
  // nav links
  document.querySelectorAll('.nav-links a').forEach(a => {
    const val = a.getAttribute('data-' + lang);
    if (val) a.textContent = val;
  });
  // case links
  document.querySelectorAll('.case-link span').forEach(span => {
    span.textContent = lang === 'pt' ? 'Ver projeto' : 'View project';
  });
}
