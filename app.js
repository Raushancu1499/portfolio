/* ===================================
   app.js – Portfolio Interactivity
   =================================== */

// ─── Navbar Scroll Effect ───────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky nav styling
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link on scroll
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ─── Hamburger Menu ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Close menu on link click
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

// ─── Typewriter Effect ──────────────────────────────────────────
const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'React.js Developer',
  'Node.js Backend Dev',
  'API Architect',
  'UI/UX Enthusiast'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleEl = document.getElementById('roleText');

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    roleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    roleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 2000; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeRole, delay);
}

typeRole();

// ─── Scroll Reveal Animation ────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// Apply reveal to major elements
const revealEls = [
  '.about-card-glow',
  '.about-content',
  '.skill-category',
  '.timeline-card',
  '.project-card',
  '.cert-card',
  '.contact-info',
  '.contact-form',
  '.hero-badge',
  '.hero-stats'
];

revealEls.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
});

// ─── Contact Form ────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const message = document.getElementById('form-message').value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  // Build mailto link
  const subject = document.getElementById('form-subject').value.trim() || 'Portfolio Contact';
  const body = `Hi Raushan,\n\nMy name is ${name}.\n\n${message}\n\nRegards,\n${name}\n${email}`;
  const mailtoLink = `mailto:raushanbca998@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;

  showToast(`Thanks ${name}! Your message is ready to send. 🚀`, 'success');
  contactForm.reset();
});

// ─── Smooth Scroll for Anchor Links ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Skill Pill Hover Ripple ─────────────────────────────────────
document.querySelectorAll('.skill-pill').forEach(pill => {
  pill.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
  pill.addEventListener('mouseleave', function () {
    this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// ─── Parallax Orbs ──────────────────────────────────────────────
const orbs = document.querySelectorAll('.hero-orb');
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 0.4;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// ─── Current Year in footer ──────────────────────────────────────
const yearEl = document.querySelector('.footer-copy');
if (yearEl) {
  yearEl.innerHTML = yearEl.innerHTML.replace('2025', new Date().getFullYear());
}

// ─── Console Easter Egg ──────────────────────────────────────────
console.log('%c👋 Hey there, developer!', 'font-size:18px; font-weight:bold; color:#7c3aed;');
console.log('%cChecking out the source? I like your style.', 'font-size:14px; color:#a78bfa;');
console.log('%c📩 Let\'s connect: raushanbca998@gmail.com', 'font-size:13px; color:#06b6d4;');
