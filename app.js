/* ===================================================
   APEX MERIDIAN — JavaScript Interactions
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVBAR SCROLL ──────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ── HAMBURGER MENU ─────────────────────────────────
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ── ANIMATED COUNTERS ──────────────────────────────
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    const heroStats = document.getElementById('hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        let current = 0;
        const duration = 1800;
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          current = Math.floor(eased * target);

          // Format with commas
          counter.textContent = current.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = target.toLocaleString();
          }
        }
        requestAnimationFrame(update);
      });
    }
  }

  window.addEventListener('scroll', startCounters, { passive: true });
  startCounters(); // run once immediately in case already in view

  // ── PARTICLE SYSTEM ────────────────────────────────
  const particleContainer = document.getElementById('hero-particles');
  if (particleContainer) {
    const PARTICLE_COUNT = 40;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const delay = Math.random() * 8;
      const duration = Math.random() * 12 + 8;
      const opacity = Math.random() * 0.4 + 0.1;

      p.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        top: ${y}%;
        background: rgba(212, 168, 83, ${opacity});
        border-radius: 50%;
        animation: particleFloat ${duration}s ${delay}s ease-in-out infinite alternate;
        pointer-events: none;
      `;
      particleContainer.appendChild(p);
    }

    // Inject particle keyframes
    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleFloat {
        from { transform: translate(0, 0) scale(1); opacity: 0.1; }
        to   { transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random() * 40 + 10)}px, ${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random() * 60 + 20)}px) scale(1.3); opacity: 0.6; }
      }
    `;
    document.head.appendChild(style);
  }

  // ── SCROLL ANIMATIONS ──────────────────────────────
  const animateEls = document.querySelectorAll(
    '.service-card, .industry-card, .testimonial-card, .pricing-card, .step, .value-list-item, .result-item, .faq-item'
  );

  // Add fade-in-up class and stagger delays
  animateEls.forEach((el, i) => {
    el.classList.add('fade-in-up');
    const delay = (i % 6) * 0.1;
    el.style.transitionDelay = `${delay}s`;
  });

  // Also animate section headers
  document.querySelectorAll('.section-header, .signup-left, .value-left, .value-right').forEach(el => {
    el.classList.add('fade-in-up');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

  // ── PRICING TOGGLE ─────────────────────────────────
  const toggleMonthly = document.getElementById('toggle-monthly');
  const toggleAnnual = document.getElementById('toggle-annual');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const pricePeriods = document.querySelectorAll('.price-period');
  let isMonthly = true;

  function updatePricing(monthly) {
    isMonthly = monthly;
    toggleMonthly.classList.toggle('active', monthly);
    toggleAnnual.classList.toggle('active', !monthly);

    priceAmounts.forEach(el => {
      const val = parseInt(el.getAttribute(monthly ? 'data-monthly' : 'data-annual'), 10);
      el.textContent = val.toLocaleString();

      // Animate price change
      el.style.transform = 'scale(0.85)';
      el.style.opacity = '0.5';
      setTimeout(() => {
        el.style.transition = 'all 0.3s ease';
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
      }, 50);
    });

    pricePeriods.forEach(el => {
      el.textContent = monthly ? '/month' : '/month (billed annually)';
    });
  }

  toggleMonthly.addEventListener('click', () => updatePricing(true));
  toggleAnnual.addEventListener('click', () => updatePricing(false));

  // ── FAQ ACCORDION ──────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      // Close all
      faqItems.forEach(i => {
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq-answer').classList.remove('open');
      });

      // Open clicked if it was closed
      if (!isExpanded) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  // ── FORM VALIDATION & SUBMISSION ───────────────────
  const form = document.getElementById('signup-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const btnText = document.getElementById('btn-text');
  const btnLoading = document.getElementById('btn-loading');
  const modal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(input, hasError) {
    input.classList.toggle('error', hasError);
    if (hasError) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateForm() {
    let valid = true;
    const required = form.querySelectorAll('[required]');

    required.forEach(field => {
      const empty = !field.value.trim();
      const badEmail = field.type === 'email' && !validateEmail(field.value);
      const ok = !empty && !badEmail;
      setError(field, !ok);
      if (!ok) valid = false;
    });

    return valid;
  }

  // Real-time validation
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      if (field.hasAttribute('required')) {
        const empty = !field.value.trim();
        const badEmail = field.type === 'email' && !validateEmail(field.value);
        setError(field, empty || badEmail);
      }
    });

    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        const empty = !field.value.trim();
        const badEmail = field.type === 'email' && !validateEmail(field.value);
        if (!empty && !badEmail) setError(field, false);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    // Simulate API call (replace with real endpoint)
    await new Promise(resolve => setTimeout(resolve, 1800));

    // Reset button
    submitBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';

    // Show success modal
    modal.style.display = 'flex';
    form.reset();
  });

  // Close modal
  modalCloseBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });

  // ── SMOOTH ANCHOR NAVIGATION ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── ACTIVE NAV HIGHLIGHTING ────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinksAll.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.color = 'var(--gold-300)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // ── TRUST LOGO TICKER (CSS-based, no JS needed)
  // ── but let's add a hover-pause effect ────────────
  const trustLogos = document.querySelector('.trust-logos');
  if (trustLogos) {
    // Clone logos for seamless infinite scroll effect
    const items = trustLogos.querySelectorAll('.trust-logo-item');
    items.forEach(item => {
      const clone = item.cloneNode(true);
      trustLogos.appendChild(clone);
    });
  }

  // ── HERO PARALLAX ──────────────────────────────────
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      heroImg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
  }

  console.log('%cApex Meridian | BD Platform Loaded', 'color: #D4A853; font-size: 14px; font-weight: bold;');
});
