/* script.js — Portfolio website interactions */

(function () {
  'use strict';

  // ── Navbar scroll behaviour ──────────────────────────────────────────────
  const navHeader = document.getElementById('nav-header');

  function onScroll() {
    navHeader.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNavLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Mobile nav toggle ────────────────────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);

    // Animate hamburger → X
    const spans = navToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(function (s) { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      const spans = navToggle.querySelectorAll('span');
      spans.forEach(function (s) { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // ── Active nav link on scroll ────────────────────────────────────────────
  const sections  = document.querySelectorAll('section[id]');
  const navItems  = document.querySelectorAll('.nav-link');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 120;
    let current = '';

    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop) {
        current = sec.getAttribute('id');
      }
    });

    navItems.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  // ── Scroll-in animation (IntersectionObserver) ───────────────────────────
  const fadeEls = document.querySelectorAll(
    '.portfolio-item, .about-grid, .stats-grid, .contact-wrap, .section-header'
  );

  fadeEls.forEach(function (el) {
    el.classList.add('fade-in-up');
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach(function (el) { observer.observe(el); });

  // ── Portfolio filter ─────────────────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      // Update button states
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Show / hide items
      portfolioItems.forEach(function (item) {
        const match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // ── Animated counters ────────────────────────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    statNumbers.forEach(function (el) {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 1600;
      const step = duration / target;
      let current = 0;

      const timer = setInterval(function () {
        current += 1;
        el.textContent = current;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, step);
    });
  }

  const statsSection = document.querySelector('.stats-section');
  const statsObserver = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    },
    { threshold: 0.4 }
  );

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ── Contact form validation ──────────────────────────────────────────────
  const form        = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Name
      const nameInput = document.getElementById('name');
      const nameError = document.getElementById('name-error');
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your name.';
        nameInput.classList.add('invalid');
        valid = false;
      } else {
        nameError.textContent = '';
        nameInput.classList.remove('invalid');
      }

      // Email
      const emailInput = document.getElementById('email');
      const emailError = document.getElementById('email-error');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('invalid');
        valid = false;
      } else {
        emailError.textContent = '';
        emailInput.classList.remove('invalid');
      }

      // Message
      const msgInput = document.getElementById('message');
      const msgError = document.getElementById('message-error');
      if (!msgInput.value.trim()) {
        msgError.textContent = 'Please enter a message.';
        msgInput.classList.add('invalid');
        valid = false;
      } else {
        msgError.textContent = '';
        msgInput.classList.remove('invalid');
      }

      if (valid) {
        formSuccess.textContent = '✓ Thanks for reaching out! I\'ll be in touch soon.';
        form.reset();
        setTimeout(function () { formSuccess.textContent = ''; }, 6000);
      }
    });

    // Live validation on blur
    ['name', 'email', 'message'].forEach(function (fieldId) {
      document.getElementById(fieldId).addEventListener('blur', function () {
        this.classList.toggle('invalid', !this.value.trim());
        const errEl = document.getElementById(fieldId + '-error');
        if (errEl && this.value.trim()) errEl.textContent = '';
      });
    });
  }

})();
