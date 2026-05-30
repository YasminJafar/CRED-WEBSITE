/* ===================================================
   CRED Clone – app.js
   Handles: navbar scroll, scroll reveal, counters,
            mobile menu
   =================================================== */

// ── 1. NAVBAR scroll effect ──────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ── 2. SCROLL REVEAL (IntersectionObserver) ──────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings slightly
        const delay = (entry.target.dataset.delay || 0) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

// Give each grid-sibling a stagger index
document.querySelectorAll(
  '.features-grid .feature-card, .security-grid .sec-card, .testimonial-grid .t-card, .neo-cards .neo-card, .about-stats .stat-card'
).forEach((el, i) => {
  el.dataset.delay = i;
});

reveals.forEach(el => revealObserver.observe(el));


// ── 3. ANIMATED COUNTERS ─────────────────────────────
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const isDecimal = target % 1 !== 0;
  const duration = 1800;
  const step = 16; // ~60fps
  const totalSteps = duration / step;
  let current = 0;
  let count = 0;

  const timer = setInterval(() => {
    count++;
    // Ease-out curve
    const progress = 1 - Math.pow(1 - count / totalSteps, 3);
    current = target * progress;

    el.textContent = isDecimal
      ? current.toFixed(1)
      : Math.floor(current).toLocaleString();

    if (count >= totalSteps) {
      clearInterval(timer);
      el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
    }
  }, step);
}


// ── 4. MOBILE MENU ───────────────────────────────────
const hamburger = document.getElementById('hamburger');

// Build mobile menu dynamically
const mobileMenu = document.createElement('div');
mobileMenu.className = 'nav-mobile-menu';
mobileMenu.innerHTML = `
  <span class="mobile-close">✕</span>
  <a href="#about"        onclick="closeMenu()">About</a>
  <a href="#features"     onclick="closeMenu()">Features</a>
  <a href="#security"     onclick="closeMenu()">Security</a>
  <a href="#testimonials" onclick="closeMenu()">Members</a>
  <a href="#" class="btn-primary" style="font-size:16px;" onclick="closeMenu()">Get Access</a>
`;
document.body.appendChild(mobileMenu);

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

mobileMenu.querySelector('.mobile-close').addEventListener('click', closeMenu);

function closeMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}


// ── 5. SMOOTH PARALLAX on hero glows ─────────────────
const glow1 = document.querySelector('.glow-1');
const glow2 = document.querySelector('.glow-2');

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  if (glow1) glow1.style.transform = `translate(${x}px, ${y}px)`;
  if (glow2) glow2.style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
});