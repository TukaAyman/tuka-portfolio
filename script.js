/* ==========================================================================
   TUKA AYMAN — PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Loading screen ---------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 900);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loader && loader.classList.add('hidden'), 3000);

  /* ---------------- Theme toggle ---------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('tuka-theme');
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'dark'); // default dark per brief
  if (initialTheme === 'light') root.setAttribute('data-theme', 'light');

  themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('tuka-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('tuka-theme', 'light');
    }
  });

  /* ---------------- Mobile nav ---------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- Scroll progress + active section ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main .section, main .hero');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function onScroll() {
    // progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    // active section highlight
    let current = 'home';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140 && rect.bottom >= 140) {
        current = sec.id;
      }
    });
    navLinkEls.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Scroll reveal (Intersection Observer) ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), (i % 4) * 90);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Skill bar fill trigger (uses .skill-card.in-view) ---------------- */
  const skillCards = document.querySelectorAll('.skill-card');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillCards.forEach(card => skillObserver.observe(card));

  /* ---------------- Timeline items reveal class (reuse observer) ---------------- */
  document.querySelectorAll('.timeline-item').forEach(item => revealObserver.observe ? null : null);

  /* ---------------- Count-up stats ---------------- */
  const statNums = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10) || 0;
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  statNums.forEach(el => countObserver.observe(el));

  /* ---------------- Typing animation ---------------- */
  const typingText = document.getElementById('typingText');
  const roles = ['Full-Stack .NET Developer', 'ASP.NET Core Developer', 'Angular Developer', 'AI Enthusiast'];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typingText.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      charIndex--;
      typingText.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  if (typingText) typeLoop();

  /* ---------------- Custom cursor ---------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover && cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .magnetic, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (canHover) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------------- 3D tilt on cards ---------------- */
  if (canHover) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------------- Particle / network background ---------------- */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6
      });
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? '30,58,138' : '96,165,250';
      const lineColor = isLight ? '30,58,138' : '59,130,246';

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotColor}, 0.55)`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${lineColor}, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------------- Contact form validation ---------------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function validateField(field) {
    const group = field.closest('.form-group');
    let valid = field.value.trim().length > 0;
    if (field.type === 'email' && valid) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    }
    group.classList.toggle('error', !valid);
    return valid;
  }

  if (form) {
    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('error')) validateField(field);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = form.querySelectorAll('input, textarea');
      let allValid = true;
      fields.forEach(field => {
        if (!validateField(field)) allValid = false;
      });
      if (!allValid) return;

      const submitBtn = form.querySelector('.form-submit');
      const submitText = document.getElementById('submitText');
      submitBtn.style.opacity = '0.7';
      submitBtn.style.pointerEvents = 'none';
      submitText.textContent = 'Sending...';

      setTimeout(() => {
        submitText.textContent = 'Send Message';
        submitBtn.style.opacity = '';
        submitBtn.style.pointerEvents = '';
        formSuccess.classList.add('show');
        form.reset();
        fields.forEach(f => f.closest('.form-group').classList.remove('error'));
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 900);
    });
  }

  /* ---------------- Project case-study data ---------------- */
  const projectData = {
    bidfast: {
      tag: 'Graduation Project · Jun – Jul 2026',
      title: 'BidFast (NaBid) — AI-Powered RFP Bidding Platform',
      media: '<img src="images/project-bidfast.png" alt="BidFast AI agentic bidding platform dashboard">',
      description: 'A multi-tenant, AI-powered RFP bidding platform built as my ITI graduation project. NaBid gives bid teams a command center where a five-agent AI pipeline — Orchestrator, Researcher, Writer, Critic, and Gap Analyst — collaborates on Microsoft Semantic Kernel to draft, refine, and score proposal responses against real RFP documents.',
      tech: ['Angular 17+', 'TypeScript', 'Tailwind CSS', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Semantic Kernel', 'RAG', 'Qdrant', 'JWT', 'Clean Architecture'],
      features: [
        'Pipeline-driven AI Workspace where users run sequential agents against live RFP projects',
        'RAG-based document search over a tenant Knowledge Vault for grounded, on-brand responses',
        'JWT authentication with role-based access control across tenants',
        'Document export module and Golden Answer library for reusable proposal content',
        'Clean Architecture split across DAL / BLL / APIs for a maintainable, testable backend'
      ],
      challenges: 'Coordinating five distinct AI agents so their outputs stayed consistent required careful prompt and state design — early runs produced proposal sections that contradicted each other. I also had to balance RAG retrieval quality against response latency for a smooth in-app experience, and keep the multi-tenant data model strictly isolated per client.',
      lessons: 'I came away with a much deeper feel for orchestrating multi-agent AI systems in production — not just calling an LLM once, but designing a pipeline where each agent has a clear contract with the next. It also sharpened how I think about Clean Architecture boundaries when AI features touch nearly every layer of the app.',
      github: 'https://github.com/Final-Project-BidFast/Front-end',
      // demo: '#'
    },
    ecommerce: {
      tag: 'Backend · Jun 2026',
      title: 'E-Commerce API — Production-Ready Backend Platform',
      media: `<div class="swagger-mock" style="position:relative;height:100%;">
                <div class="swagger-mock-topbar"><span class="swagger-dot"></span><span class="swagger-dot"></span><span class="swagger-dot"></span><span class="swagger-mock-url">localhost:5001/swagger</span></div>
                <div class="swagger-mock-title">ECommerceAPI <em>v1.0</em></div>
                <div class="swagger-mock-row"><span class="verb verb-get">GET</span><span>/api/products</span></div>
                <div class="swagger-mock-row"><span class="verb verb-post">POST</span><span>/api/cart</span></div>
                <div class="swagger-mock-row"><span class="verb verb-get">GET</span><span>/api/orders</span></div>
                <div class="swagger-mock-row"><span class="verb verb-put">PUT</span><span>/api/products/&#123;id&#125;</span></div>
                <div class="swagger-mock-row"><span class="verb verb-post">POST</span><span>/api/auth/login</span></div>
                <div class="swagger-mock-row"><span class="verb verb-del">DEL</span><span>/api/cart/&#123;id&#125;</span></div>
              </div>`,
      description: 'A production-ready E-Commerce backend built from scratch with ASP.NET Core 10, designed around Clean Architecture (N-Tier) with the Repository Pattern and Unit of Work for consistent, transactional data access across every request.',
      tech: ['ASP.NET Core 10', 'C#', 'Entity Framework Core', 'SQL Server', 'JWT', 'AutoMapper', 'FluentValidation', 'Scalar Docs'],
      features: [
        'RESTful endpoints for authentication, categories, products, cart, and orders',
        'Role-based authorization for Admin and Customer via JWT and ASP.NET Core Identity',
        'Repository Pattern + Unit of Work for clean, transactional data access',
        'AutoMapper and FluentValidation for consistent DTO mapping and input validation',
        'Interactive Scalar API documentation for easy endpoint testing'
      ],
      challenges: 'Migrating seed data and Identity configuration out of Designer.cs into Program.cs (using UserManager/RoleManager) took some untangling after an EF Core upgrade, and I hit several breaking changes in the OpenAPI namespace that needed re-wiring across the API layer.',
      lessons: 'This project cemented my understanding of the Repository + Unit of Work pattern in real transactional scenarios, and taught me to treat migrations and seed data as first-class citizens of the architecture, not an afterthought.',
      github: 'https://github.com/TukaAyman/ECommerceAPI',
      // demo: '#'
    },
    mygirl: {
      tag: 'SPA · Apr 2026',
      title: 'My-Girl — E-Commerce Web Application',
      media: '<img src="images/project-mygirl.png" alt="My-Girl e-commerce landing page">',
      description: 'A scalable single-page e-commerce application for a curated beauty storefront, handling authentication, product browsing, cart management, and order workflows through cleanly separated Angular services.',
      tech: ['Angular 17+', 'TypeScript', 'Bootstrap', 'RESTful API', 'JSON Server'],
      features: [
        'Modular services — AuthService, ProductService, CartService, OrderService — each with a single responsibility',
        'Secure authentication with JWT and route protection via AuthGuard (CanActivate)',
        'HTTP Interceptors for attaching tokens and handling API errors centrally',
        'Responsive storefront UI with product cards, cart drawer, and checkout flow'
      ],
      challenges: 'Keeping state consistent between the cart, order, and product services without a heavier state-management library meant being disciplined about where state lived and how components subscribed to it.',
      lessons: 'This was where service-based architecture in Angular really clicked for me — designing services around single responsibilities made the app far easier to extend and debug than a more tangled first attempt would have been.',
      github: 'https://github.com/TukaAyman/MY-GIRL-Angular',
      // demo: '#'
    },
    examprep: {
      tag: 'Web App · Feb 2026',
      title: 'Exam Prep — Online Exam Platform',
      media: '<img src="images/project-examprep.png" alt="Exam Prep online exam platform landing page">',
      description: 'A dynamic online exam preparation platform with a bank of 40+ questions, a timed exam engine, and automated scoring with detailed performance analysis — built entirely with vanilla JavaScript.',
      tech: ['JavaScript (ES6+)', 'HTML5', 'Tailwind CSS', 'Local Storage API'],
      features: [
        'Timed exam engine with a live countdown and auto-submit on timeout',
        'Automated scoring engine with per-subject performance breakdowns',
        'Question bank covering multiple subjects with randomized ordering',
        'Progress and results persisted locally via the Local Storage API'
      ],
      challenges: 'Building a reliable timer that stayed accurate across tab switches and browser throttling took some iteration, as did structuring the scoring logic to handle partial completions gracefully.',
      lessons: 'Working without a framework here was a good reminder of how much structure you have to build yourself — it sharpened my vanilla JS fundamentals and made me appreciate what frameworks like Angular give you for free.',
      github: 'https://github.com/TukaAyman/Examamination-system',
      // demo: '#'
    }
  };

  /* ---------------- Project modal open/close ---------------- */
  const projectModal = document.getElementById('projectModal');
  const modalMedia = document.getElementById('modalMedia');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalTech = document.getElementById('modalTech');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalChallenges = document.getElementById('modalChallenges');
  const modalLessons = document.getElementById('modalLessons');
  const modalGithub = document.getElementById('modalGithub');
  // const modalDemo = document.getElementById('modalDemo');

  function openProjectModal(key) {
    const data = projectData[key];
    if (!data || !projectModal) return;

    modalMedia.innerHTML = data.media;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalTech.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');
    modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
    modalChallenges.textContent = data.challenges;
    modalLessons.textContent = data.lessons;
    modalGithub.href = data.github;
    // modalDemo.href = data.demo;

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) closeProjectModal();
  });

  /* ---------------- Back to top ---------------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Navbar shrink on scroll ---------------- */
  const navbar = document.getElementById('navbar');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    navbar.style.top = window.scrollY > 40 ? '10px' : '16px';
    lastY = window.scrollY;
  }, { passive: true });

  /* ---------------- Konami code easter egg ---------------- */
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIndex = 0;
  const easterEgg = document.getElementById('easterEgg');

  window.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konami.length) {
        easterEgg.classList.add('show');
        setTimeout(() => easterEgg.classList.remove('show'), 4500);
        konamiIndex = 0;
      }
    } else {
      konamiIndex = key === konami[0] ? 1 : 0;
    }
  });

});
