// Menu mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
// Fecha o menu ao clicar em um link
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));
// Fecha com Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.focus();
  }
});

// Reveal on scroll (com fallback se sem IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Filtro portfólio
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    const f = btn.dataset.filter;
    works.forEach(w => {
      const show = f === 'all' || w.dataset.cat === f;
      w.classList.toggle('hidden', !show);
      if (show) { w.classList.add('visible'); }
    });
  });
});

// Contadores (respeita reduced motion)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const counters = document.querySelectorAll('.count');
if (reduceMotion) {
  counters.forEach(el => { el.textContent = el.dataset.count; });
} else if ('IntersectionObserver' in window) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count;
      let cur = 0;
      const step = Math.max(1, Math.round(target / 40));
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur;
      }, 40);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));
} else {
  counters.forEach(el => { el.textContent = el.dataset.count; });
}

// Slider depoimentos (com dots, teclado e pausa no hover)
const slides = document.querySelectorAll('.slide');
const dotsWrap = document.getElementById('sliderDots');
let idx = 0, timer;
slides.forEach((_, k) => {
  const d = document.createElement('button');
  d.setAttribute('role', 'tab');
  d.setAttribute('aria-label', 'Depoimento ' + (k + 1));
  if (k === 0) d.classList.add('active');
  d.addEventListener('click', () => { show(k); restart(); });
  dotsWrap.appendChild(d);
});
const dots = dotsWrap.querySelectorAll('button');
function show(i) {
  slides.forEach((s, k) => s.classList.toggle('active', k === i));
  dots.forEach((d, k) => d.classList.toggle('active', k === i));
  idx = i;
}
function next() { show((idx + 1) % slides.length); }
function prev() { show((idx - 1 + slides.length) % slides.length); }
document.getElementById('next').addEventListener('click', () => { next(); restart(); });
document.getElementById('prev').addEventListener('click', () => { prev(); restart(); });
document.getElementById('slider').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { next(); restart(); }
  if (e.key === 'ArrowLeft') { prev(); restart(); }
});
const sliderEl = document.getElementById('slider');
function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(next, 6000); }
if (!reduceMotion) {
  timer = setInterval(next, 6000);
  sliderEl.addEventListener('mouseenter', () => clearInterval(timer));
  sliderEl.addEventListener('mouseleave', restart);
}

// FAQ sanfona (com aria-expanded)
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  q.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('open');
      q.setAttribute('aria-expanded', 'true');
    }
  });
});
