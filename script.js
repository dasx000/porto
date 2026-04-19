'use strict';

/* ═══════════════════════════════════════════════════════
   PORTOFOLIO — Diky Adisaputra S.P.
   script.js
   ═══════════════════════════════════════════════════════ */

// ─── Navbar scroll effect ─────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── Active nav link on scroll ────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateActiveNav);

// ─── Mobile hamburger ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
  navMenu.style.flexDirection = 'column';
  navMenu.style.position = 'absolute';
  navMenu.style.top = '64px';
  navMenu.style.left = '0';
  navMenu.style.right = '0';
  navMenu.style.background = 'rgba(255,255,255,.97)';
  navMenu.style.padding = '20px 24px';
  navMenu.style.gap = '20px';
  navMenu.style.borderBottom = '1px solid #e5e7eb';
  navMenu.style.backdropFilter = 'blur(16px)';
});
navMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => { navMenu.style.display = 'none'; });
});

// ─── Hero Particle Canvas ─────────────────────────────
(function initHeroParticles() {
  const wrap = document.getElementById('heroParticles');
  const cvs  = document.createElement('canvas');
  cvs.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  wrap.appendChild(cvs);
  const ctx  = cvs.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = cvs.width  = cvs.offsetWidth;
    H = cvs.height = cvs.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initParts(); });

  function initParts() {
    particles = [];
    const count = Math.floor((W * H) / 14000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - .5) * .4,
        vy: (Math.random() - .5) * .4,
        r:  Math.random() * 1.8 + .4,
        a:  Math.random() * .5 + .1,
      });
    }
  }
  initParts();

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(134,239,172,${p.a})`;
      ctx.fill();
    });

    // Constellation lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.globalAlpha = (1 - d / 120) * 0.18;
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth   = .8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ─── Intersection Observer (AOS-like) ────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = +(entry.target.dataset.aosDelay || 0);
      setTimeout(() => {
        entry.target.classList.add('visible');
        // Animate bars when they enter view
        animateBarsInElement(entry.target);
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

function animateBarsInElement(el) {
  el.querySelectorAll('.edu-fill, .skill-fill, .ki-fill').forEach(bar => {
    setTimeout(() => bar.classList.add('animated'), 200);
  });
}

// Observe bars that are inside AOS containers
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('animated'), 300);
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.edu-fill, .skill-fill, .ki-fill').forEach(bar => {
  barObserver.observe(bar);
});

// ─── Animated counter ─────────────────────────────────
function animateCounter(el) {
  const target = +el.dataset.target;
  const dur    = target > 999 ? 2000 : 1200;
  const start  = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString('id-ID');
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('id-ID');
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: .5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ─── Smooth scroll for nav links ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ─── Skill fill data attribute → CSS var ─────────────
document.querySelectorAll('.skill-fill').forEach(el => {
  el.style.setProperty('--w', el.dataset.w + '%');
});
