/* ============================================================
   MOFIYINFUNOLUWA OLOWU — Portfolio JavaScript
   Handles: Nav, Scroll Reveal, Filters, Mobile Menu, Form
   ============================================================ */

(function() {
  'use strict';

  // ── DOM helpers ─────────────────────────────────────────────
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ── Intersection Observer: Reveal ───────────────────────────
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Stagger siblings slightly
          const siblings = $$('.reveal', entry.target.parentElement);
          siblings.forEach((el, i) => {
            if (!el.classList.contains('visible')) {
              el.style.transitionDelay = `${i * 60}ms`;
            }
          });
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    $$('.reveal').forEach(el => observer.observe(el));
  }

  // ── Navigation: Scroll Behaviour ─────────────────────────────
  function initNav() {
    const nav = $('#nav');
    if (!nav) return;

    let lastY = 0;

    const handleScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 60);
      lastY = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // ── Mobile Menu ──────────────────────────────────────────────
  function initMobileMenu() {
    const hamburger  = $('#hamburger');
    const menu       = $('#mobile-menu');
    const closeBtn   = $('#mobile-close');
    const mobileLinks = $$('.mobile-menu__link');

    if (!hamburger || !menu) return;

    const openMenu = () => {
      menu.classList.add('open');
      menu.removeAttribute('aria-hidden');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Close on ESC
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
    });
  }

  // ── Active Nav Link: Highlight on Scroll ────────────────────
  function initActiveNavLinks() {
    const sections = $$('section[id], div[id]');
    const navLinks  = $$('.nav__link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove('nav__link--active'));
          const active = navLinks.find(link =>
            link.getAttribute('href') === `#${entry.target.id}`
          );
          if (active) active.classList.add('nav__link--active');
        }
      });
    }, {
      threshold: 0.4
    });

    sections.forEach(s => observer.observe(s));
  }

  // ── Scroll To Top Button ─────────────────────────────────────
  function initScrollTop() {
    const btn = $('#scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Portfolio Filter (Case Studies) ─────────────────────────
  function initFilters() {
    const filterBtns = $$('.filter-btn');
    const caseStudies = $$('.case-study');

    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // Update button states
        filterBtns.forEach(b => {
          b.classList.remove('filter-btn--active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('filter-btn--active');
        btn.setAttribute('aria-selected', 'true');

        // Filter case studies with animation
        caseStudies.forEach(cs => {
          const category = cs.dataset.category;
          const show = filter === 'all' || category === filter;

          if (show) {
            cs.style.display = '';
            cs.style.opacity = '0';
            cs.style.transform = 'translateY(16px)';
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                cs.style.opacity = '1';
                cs.style.transform = 'translateY(0)';
                cs.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              });
            });
          } else {
            cs.style.opacity = '0';
            cs.style.transform = 'translateY(16px)';
            setTimeout(() => {
              cs.style.display = 'none';
            }, 350);
          }
        });
      });
    });
  }

  // ── Contact Form ─────────────────────────────────────────────
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('[type="submit"]');
      const name  = $('#form-name')?.value?.trim();
      const email = $('#form-email')?.value?.trim();
      const msg   = $('#form-message')?.value?.trim();

      // Basic validation
      if (!name || !email || !msg) {
        showFormError(form, 'Please fill in all required fields.');
        return;
      }

      if (!isValidEmail(email)) {
        showFormError(form, 'Please enter a valid email address.');
        return;
      }

      // Simulate form submission
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        showFormSuccess(form);
        submitBtn.textContent = 'Send Message →';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
        form.reset();
      }, 1600);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormError(form, msg) {
    removeFormMessages(form);
    const el = document.createElement('p');
    el.className = 'form-message form-message--error';
    el.textContent = msg;
    el.style.cssText = `
      color: #f87171;
      font-size: 0.875rem;
      padding: 0.75rem 1rem;
      background: rgba(248,113,113,0.1);
      border: 1px solid rgba(248,113,113,0.2);
      border-radius: 8px;
      margin-top: -0.5rem;
    `;
    form.insertBefore(el, form.lastElementChild);
    setTimeout(() => el.remove(), 4000);
  }

  function showFormSuccess(form) {
    removeFormMessages(form);
    const el = document.createElement('p');
    el.className = 'form-message form-message--success';
    el.textContent = '✓ Message sent! I\'ll be in touch within 24 hours.';
    el.style.cssText = `
      color: #4ade80;
      font-size: 0.875rem;
      padding: 0.75rem 1rem;
      background: rgba(74,222,128,0.1);
      border: 1px solid rgba(74,222,128,0.2);
      border-radius: 8px;
      margin-top: -0.5rem;
    `;
    form.insertBefore(el, form.lastElementChild);
    setTimeout(() => el.remove(), 6000);
  }

  function removeFormMessages(form) {
    $$('.form-message', form).forEach(el => el.remove());
  }

  // ── Smooth Nav Click Scrolling ────────────────────────────────
  function initSmoothScrollLinks() {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const targetId = link.getAttribute('href').slice(1);
        const target   = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const navHeight = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-height')) || 72;

        const y = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top: y, behavior: 'smooth' });
      });
    });
  }

  // ── Typewriter effect for hero accent (subtle) ───────────────
  function initHeroMicroAnimation() {
    // Add subtle entrance staggering to hero stats
    $$('.hero__stat').forEach((stat, i) => {
      stat.style.animationDelay = `${0.5 + i * 0.1}s`;
    });
  }

  // ── Parallax on Hero (subtle) ─────────────────────────────────
  function initHeroParallax() {
    const heroBg = $('.hero__bg-grid');
    if (!heroBg || window.innerWidth < 768) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `translateY(${y * 0.2}px)`;
    }, { passive: true });
  }

  // ── Number Counter Animation (Results section) ────────────────
  function initCounters() {
    const counters = $$('.result-card__number');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const raw = el.textContent;

          // Extract numeric value and suffix
          const match = raw.match(/^([\d.]+)(.*)$/);
          if (!match) return;

          const endNum  = parseFloat(match[1]);
          const suffix  = match[2];
          const isDecimal = match[1].includes('.');
          const duration = 1500;
          const start = performance.now();

          const tick = (now) => {
            const elapsed  = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = endNum * ease;

            el.textContent = (isDecimal
              ? current.toFixed(1)
              : Math.round(current)
            ) + suffix;

            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = raw; // restore exact original
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // ── Active nav section highlight ──────────────────────────────
  function initNavActiveHighlight() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav__link:not(.nav__link--cta)');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
          navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === '#' + entry.target.id;
            link.style.color = isActive ? 'var(--color-text)' : '';
            link.style.background = isActive ? 'rgba(255,255,255,0.06)' : '';
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));
  }

  // ── Init all ─────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initNav();
    initMobileMenu();
    initScrollTop();
    initFilters();
    initContactForm();
    initSmoothScrollLinks();
    initHeroMicroAnimation();
    initHeroParallax();
    initCounters();
    initNavActiveHighlight();
  });

})();
