/* =====================================================
   MARIACHI GALLOS DE ACÁMBARO — script.js
   ===================================================== */

/* ---- NAVBAR: scroll effect + toggle mobile ---- */
const navbar   = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

/* Cerrar menú al hacer clic en un enlace */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- SCROLL REVEAL con IntersectionObserver ---- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ---- CONTADOR ANIMADO DE ESTADÍSTICAS ---- */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    /* easeOutQuart */
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = Math.round(ease * target);

    /* Formato: si el número supera 999 usar punto de miles */
    el.textContent = current >= 1000
      ? current.toLocaleString('es-MX')
      : current;

    /* Agregar "+" como sufijo visual */
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = (target >= 1000
        ? target.toLocaleString('es-MX')
        : target) + '+';
    }
  }

  requestAnimationFrame(step);
}

/* Lanzar contadores cuando la sección sea visible */
const statNums = document.querySelectorAll('.stat-num[data-target]');

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
        statObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach(el => statObserver.observe(el));

/* ---- SMOOTH SCROLL para anclas internas ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    const navH   = navbar.offsetHeight;
    const offset = targetEl.getBoundingClientRect().top + window.scrollY - navH - 20;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

/* ---- GALERÍA: efecto parallax suave en hover ---- */
document.querySelectorAll('.galeria-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    const svg = item.querySelector('svg');
    if (svg) svg.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
  });
  item.addEventListener('mouseleave', () => {
    const svg = item.querySelector('svg');
    if (svg) svg.style.transform = '';
  });
});

/* ---- ACTIVE NAV LINK al hacer scroll ---- */
const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--gold)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(sec => sectionObserver.observe(sec));

/* ---- PEQUEÑA ANIMACIÓN de entrada para el hero ---- */
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.hero-content')?.classList.add('fade-in');
});
