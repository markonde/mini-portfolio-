/* Preloader hide on load */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  setTimeout(() => {
    pre.classList.add('fade-out');
    pre.addEventListener('animationend', () => pre.classList.add('hidden'), { once: true });
  }, 500);
});

/* Particles init */
window.addEventListener('load', () => {
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 55, density: { enable: true, value_area: 800 } },
        color: { value: '#ff6600' },
        shape: { type: 'circle' },
        opacity: { value: 0.25 },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: '#ff6600',
          opacity: 0.16,
          width: 1
        },
        move: { enable: true, speed: 1.8 }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
        modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
  }
});

/* DOM interactions */
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  navToggle && navToggle.addEventListener('click', () => {
    const isVisible = window.getComputedStyle(navLinks).display !== 'none';
    navLinks.style.display = isVisible ? 'none' : 'flex';
  });

  document.querySelectorAll('a.nav-link, a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.innerWidth <= 768 && navLinks) navLinks.style.display = 'none';
      }
    });
  });

  const faders = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  faders.forEach(f => observer.observe(f));

  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) scrollBtn.classList.add('show'); else scrollBtn.classList.remove('show');
  });
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
});

/* Certificate modal */
(function () {
  const modal = document.getElementById('certModal');
  const modalImg = document.getElementById('certModalImg');
  const closeBtn = document.querySelector('.cert-close');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.cert-btn');
    if (!btn) return;
    const src = btn.getAttribute('data-cert');
    if (!src) return;
    modalImg.src = src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  closeBtn && closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
  });

  modal && modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
    }
  });
})();