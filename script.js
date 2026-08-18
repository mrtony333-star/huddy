/* =========================================================
   PORTFOLIO SCRIPT
   Table of contents:
   1. Loader
   2. Theme toggle (dark / light, saved to localStorage)
   3. Mobile hamburger menu
   4. Navbar scroll state + active section detection
   5. Smooth scroll (native CSS handles most; JS closes mobile menu)
   6. Hero typing animation (roles)
   7. Hero code-editor typing animation
   8. About "Read More" toggle
   9. Animated counters (About stats)
   10. Skill bar animation on scroll
   11. Project filtering
   12. Contact form validation
   13. Back-to-top button
   14. Generic scroll-reveal for [data-reveal] elements
   15. Footer year
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 300);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loader && loader.classList.add('is-hidden'), 2500);

  /* ---------- 2. THEME TOGGLE ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
    themeToggle.setAttribute('aria-pressed', savedTheme === 'light');
  } else {
    // Respect system preference if nothing saved yet
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    if (prefersLight) root.setAttribute('data-theme', 'light');
  }

  themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    const next = isLight ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    themeToggle.setAttribute('aria-pressed', String(!isLight));
  });

  /* ---------- 3. MOBILE HAMBURGER MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function closeMenu() {
    navLinks.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
  }
  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  hamburger.addEventListener('click', toggleMenu);

  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- 4. NAVBAR SCROLL STATE + ACTIVE SECTION ---------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateNavbarState() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  function updateActiveLink() {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0] ? sections[0].id : '';

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinkEls.forEach((link) => {
      const targetId = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active-link', targetId === currentId);
    });
  }

  /* ---------- 13. BACK-TO-TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  function updateBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateNavbarState();
        updateActiveLink();
        updateBackToTop();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });
  updateNavbarState();
  updateActiveLink();
  updateBackToTop();

  /* ---------- 6. HERO TYPING ANIMATION (ROLES) ---------- */
  const roles = ['Web Developer', 'C++ Programmer', 'Problem Solver', 'UI Enthusiast'];
  const roleEl = document.getElementById('typedRole');
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function typeRoleLoop() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    roleEl.textContent = currentRole.substring(0, charIndex);

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1600; // pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300;
    }

    setTimeout(typeRoleLoop, delay);
  }
  setTimeout(typeRoleLoop, 1200);

  /* ---------- 7. HERO CODE EDITOR TYPING ---------- */
  const codeLines = [
    { text: '#include ', cls: 'tok-kw' },
    { text: '<iostream>\n', cls: 'tok-str' },
    { text: 'using ', cls: 'tok-kw' },
    { text: 'namespace ', cls: 'tok-kw' },
    { text: 'std;\n\n', cls: 'tok-plain' },
    { text: 'struct ', cls: 'tok-kw' },
    { text: 'Developer {\n', cls: 'tok-type' },
    { text: '    string ', cls: 'tok-type' },
    { text: 'name = ', cls: 'tok-plain' },
    { text: '"Alok"', cls: 'tok-str' },
    { text: ';\n', cls: 'tok-plain' },
    { text: '    string ', cls: 'tok-type' },
    { text: 'stack[2] = {', cls: 'tok-plain' },
    { text: '"Web"', cls: 'tok-str' },
    { text: ', ', cls: 'tok-plain' },
    { text: '"C++"', cls: 'tok-str' },
    { text: '};\n\n', cls: 'tok-plain' },
    { text: '    void ', cls: 'tok-kw' },
    { text: 'build', cls: 'tok-fn' },
    { text: '() {\n', cls: 'tok-plain' },
    { text: '        cout ', cls: 'tok-plain' },
    { text: '<< ', cls: 'tok-plain' },
    { text: '"Let\'s create something great."', cls: 'tok-str' },
    { text: ';\n    }\n};\n\n', cls: 'tok-plain' },
    { text: 'int ', cls: 'tok-kw' },
    { text: 'main', cls: 'tok-fn' },
    { text: '() {\n', cls: 'tok-plain' },
    { text: '    Developer alok;\n', cls: 'tok-plain' },
    { text: '    alok.build();\n', cls: 'tok-plain' },
    { text: '    return ', cls: 'tok-kw' },
    { text: '0', cls: 'tok-num' },
    { text: ';\n}', cls: 'tok-plain' }
  ];

  const editorCodeEl = document.getElementById('editorCode');

  function typeEditorCode() {
    let lineIdx = 0;

    function typeNextChunk() {
      if (lineIdx >= codeLines.length) {
        // Restart the animation after a pause
        setTimeout(() => {
          editorCodeEl.innerHTML = '';
          setTimeout(typeEditorCode, 400);
        }, 3200);
        return;
      }

      const chunk = codeLines[lineIdx];
      const span = document.createElement('span');
      span.className = chunk.cls;
      editorCodeEl.appendChild(span);

      let i = 0;
      function typeChar() {
        if (i < chunk.text.length) {
          span.textContent += chunk.text[i];
          i++;
          setTimeout(typeChar, 12);
        } else {
          lineIdx++;
          setTimeout(typeNextChunk, 20);
        }
      }
      typeChar();
    }

    typeNextChunk();
  }

  if (editorCodeEl) {
    setTimeout(typeEditorCode, 900);
  }

  /* ---------- 8. ABOUT "READ MORE" TOGGLE ---------- */
  const aboutToggle = document.getElementById('aboutToggle');
  const aboutStats = document.getElementById('aboutStats').closest('.about__content');

  aboutToggle.addEventListener('click', () => {
    const expanded = aboutToggle.getAttribute('aria-expanded') === 'true';
    aboutToggle.setAttribute('aria-expanded', String(!expanded));
    aboutStats.classList.toggle('about--expanded');
    aboutToggle.childNodes[0].textContent = expanded ? 'Read More ' : 'Read Less ';
  });

  /* ---------- 9. ANIMATED COUNTERS ---------- */
  const statNums = document.querySelectorAll('.stat__num');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  /* ---------- 10. SKILL BAR ANIMATION ---------- */
  const skillFills = document.querySelectorAll('.skill-bar__fill');

  /* ---------- Combined IntersectionObserver for reveal + counters + skills ---------- */
  const revealTargets = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach((el) => revealObserver.observe(el));

  const statsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statNums.forEach(animateCounter);
        obs.disconnect();
      }
    });
  }, { threshold: 0.4 });
  const statsGrid = document.getElementById('aboutStats');
  if (statsGrid) statsObserver.observe(statsGrid);

  const skillsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skillFills.forEach((fill) => {
          const percent = fill.getAttribute('data-percent');
          fill.style.width = percent + '%';
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) skillsObserver.observe(skillsGrid);

  /* Auto-mark section headings / cards with data-reveal for a gentle entrance */
  document.querySelectorAll(
    '.about__media, .about__content, .skill-card, .project-card, .service-card, .timeline__item, .contact__info, .contact-form'
  ).forEach((el) => el.setAttribute('data-reveal', ''));
  // Re-run observer registration for newly tagged elements
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (!el.classList.contains('is-revealed')) revealObserver.observe(el);
  });

  /* ---------- 11. PROJECT FILTERING ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-filtered-out', !show);
      });
    });
  });

  /* ---------- 12. CONTACT FORM VALIDATION ---------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (v) => v.trim().length >= 2,
      message: 'Please enter your name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address.'
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (v) => v.trim().length >= 3,
      message: 'Please enter a subject (at least 3 characters).'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (v) => v.trim().length >= 10,
      message: 'Your message should be at least 10 characters.'
    }
  };

  function validateField(key) {
    const field = fields[key];
    const value = field.input.value;
    const valid = field.validate(value);
    const wrapper = field.input.closest('.form-field');

    if (!valid) {
      wrapper.classList.add('has-error');
      field.error.textContent = field.message;
    } else {
      wrapper.classList.remove('has-error');
      field.error.textContent = '';
    }
    return valid;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
    fields[key].input.addEventListener('input', () => {
      const wrapper = fields[key].input.closest('.form-field');
      if (wrapper.classList.contains('has-error')) validateField(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) allValid = false;
    });

    if (!allValid) {
      formSuccess.classList.remove('is-visible');
      const firstError = form.querySelector('.form-field.has-error input, .form-field.has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    // No backend is connected — replace this block with a real fetch()/API call
    // when you wire this form up to an email service or backend endpoint.
    formSuccess.classList.add('is-visible');
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].input.closest('.form-field').classList.remove('has-error');
      fields[key].error.textContent = '';
    });

    setTimeout(() => formSuccess.classList.remove('is-visible'), 6000);
  });

  /* ---------- 15. FOOTER YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
