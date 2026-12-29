// Nav scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observerNav.observe(s));

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observerReveal = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${(i % 4) * 0.08}s`;
      entry.target.classList.add('visible');
      observerReveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observerReveal.observe(el));

// Hero: each highlighted caption word points at a region of the portrait
const captioned = document.getElementById('captioned');
const words = [...captioned.querySelectorAll('[data-target]')];
const showRegion = (name) => {
  words.forEach(w => w.classList.toggle('on', w.dataset.target === name));
  captioned.querySelectorAll('.region').forEach(r => r.classList.toggle('on', r.dataset.region === name));
};
let tour;
words.forEach(w => ['mouseenter', 'focus', 'click'].forEach(type =>
  w.addEventListener(type, () => { clearInterval(tour); showRegion(w.dataset.target); })
));

// Play through the words once on load, then rest on the first
showRegion(words[0].dataset.target);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let step = 0;
  tour = setInterval(() => {
    step += 1;
    showRegion(words[step % words.length].dataset.target);
    if (step === words.length) clearInterval(tour);
  }, 1300);
}

// Skills: picking a project lights up the skills used in it
const picks = document.querySelectorAll('.skill-picker button');
const skills = document.querySelectorAll('.skill-box li');
picks.forEach(pick => ['mouseenter', 'focus', 'click'].forEach(type =>
  pick.addEventListener(type, () => {
    picks.forEach(p => p.setAttribute('aria-pressed', p === pick));
    skills.forEach(s => s.classList.toggle('on', s.dataset.used.split(' ').includes(pick.dataset.project)));
  })
));
