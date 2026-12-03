// Menu mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const headerCta = document.querySelector('.header-cta');
const firstNavLink = nav?.querySelector('a');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  if (headerCta) headerCta.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  // Foco no primeiro link ao abrir
  if (open && firstNavLink) {
    setTimeout(() => firstNavLink.focus(), 50);
  }
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  if (headerCta) headerCta.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.focus();
}));

// Fecha com Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    if (headerCta) headerCta.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.focus();
  }
});

// Trap de foco no menu mobile (opcional, mas bom para a11y)
nav.addEventListener('keydown', (e) => {
  if (!nav.classList.contains('open')) return;
  const focusable = nav.querySelectorAll('a, button');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.key === 'Tab') {
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// Reveal on scroll (com fallback se sem IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Filtro portfólio
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const f = btn.dataset.filter;
    works.forEach(w => {
      const show = f === 'all' || w.dataset.cat === f;
      w.classList.toggle('hidden', !show);
      if (show) { w.classList.add('visible'); }
    });
  });
});

// FAQ sanfona (com aria-expanded e controls)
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