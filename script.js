'use strict';

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.service-card, .step, .about-content, .about-visual, .contact-info, .contact-form, .trusted-logos'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Contact form submission
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    form.innerHTML = `
      <div class="form-success">
        <div style="font-size:3rem;margin-bottom:16px">✅</div>
        <h3>We'll be in touch soon!</h3>
        <p>Thanks for reaching out. Expect a reply within one business day.</p>
      </div>
    `;
  }, 1200);
});

// Animate metrics bar on scroll
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        requestAnimationFrame(() => {
          setTimeout(() => { bar.style.width = width; }, 100);
        });
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const metricsCard = document.querySelector('.metrics-card');
if (metricsCard) barObserver.observe(metricsCard);

// Live-update agent status numbers (cosmetic demo effect)
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const agentStatuses = [
  { el: null, base: 47, unit: 'queries', label: 'Handling {n} queries' },
  { el: null, base: 312, unit: 'emails', label: 'Sent {n} emails today' },
];

document.querySelectorAll('.agent-status').forEach((el, i) => {
  if (i < agentStatuses.length) {
    agentStatuses[i].el = el;
  }
});

setInterval(() => {
  agentStatuses.forEach(agent => {
    if (!agent.el) return;
    agent.base += randomBetween(0, 3);
    agent.el.textContent = agent.label.replace('{n}', agent.base);
  });
}, 3000);
