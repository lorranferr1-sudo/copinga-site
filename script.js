const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal:not(.about-copy):not(.about-art)').forEach((element) => observer.observe(element));

const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle('visible', entry.isIntersecting));
}, { threshold: 0.22 });

document.querySelectorAll('.about-copy, .about-art').forEach((element) => aboutObserver.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#back-to-top').addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const slides = [...document.querySelectorAll('.hero-slide')];
const slideButtons = [...document.querySelectorAll('.hero-controls button')];
let currentSlide = 0;
let slideTimer;
const slideDuration = 4000;
const firstSlideDuration = 6000;

function showSlide(index) {
  currentSlide = index;
  slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === index));
  slideButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'true' : 'false');
  });
}

function startCarousel() {
  clearTimeout(slideTimer);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    slideTimer = setTimeout(() => {
      showSlide((currentSlide + 1) % slides.length);
      startCarousel();
    }, currentSlide === 0 ? firstSlideDuration : slideDuration);
  }
}

slideButtons.forEach((button, index) => button.addEventListener('click', () => {
  showSlide(index);
  startCarousel();
}));

document.addEventListener('visibilitychange', () => {
  clearTimeout(slideTimer);
  if (!document.hidden) startCarousel();
});
startCarousel();
