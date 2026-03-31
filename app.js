document.addEventListener('DOMContentLoaded', () => {

  // ── GSAP ──
  gsap.registerPlugin(ScrollTrigger);

  // ── NAV SCROLL ──
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── MOBILE MENU ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── HERO BG LOADED ──
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    const img = new Image();
    img.onload = () => heroBg.classList.add('loaded');
    img.src = 'assets/img/hero.jpg';
  }

  // ── LUCIDE ICONS ──
  lucide.createIcons();

  // ── WHATSAPP FLOAT ──
  const waFloat = document.querySelector('.wa-float');
  window.addEventListener('scroll', () => {
    waFloat.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // ── GSAP REVEAL ──
  gsap.utils.toArray('.gs-reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // ── HERO PARALLAX ──
  gsap.to('.hero-bg', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // ── STATS COUNTER ANIMATION ──
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const suffix = counter.getAttribute('data-suffix') || '';
    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(counter,
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.5,
            ease: 'power1.out',
            snap: { innerText: 1 },
            onUpdate: function() {
              counter.textContent = Math.floor(this.targets()[0].innerText) + suffix;
            }
          }
        );
      }
    });
  });

  // ── CONTACT FORM ──
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader" class="w-4 h-4 animate-spin"></i> Enviando...';
      lucide.createIcons();

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          form.style.display = 'none';
          success.style.display = 'block';
        } else {
          btn.disabled = false;
          btn.innerHTML = 'Error — Intentá de nuevo';
        }
      } catch {
        btn.disabled = false;
        btn.innerHTML = 'Sin conexión — Intentá de nuevo';
      }
    });
  }

});
