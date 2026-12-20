(() => {
  'use strict';

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Photo carousel (replaces the 80 KB Bootstrap JS bundle)
  const carousel = document.getElementById('photo-carousel');
  if (!carousel) return;

  const slides = [...carousel.querySelectorAll('.carousel-item')];
  if (slides.length < 2) return;

  const INTERVAL = 5000;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = Math.max(0, slides.findIndex((s) => s.classList.contains('active')));
  let timer = null;
  let inView = false;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((slide, n) => slide.classList.toggle('active', n === index));
    carousel.classList.add('animate'); // fade only after the first change
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (inView && !document.hidden && !reduceMotion.matches) {
      timer = setInterval(() => show(index + 1), INTERVAL);
    }
  };

  carousel.addEventListener('click', (event) => {
    const button = event.target.closest('[data-slide]');
    if (!button) return;
    show(index + (button.dataset.slide === 'next' ? 1 : -1));
    start();
  });

  // Pause while hovered/focused, when the tab is hidden, or when off-screen
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', start);

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    start();
  }).observe(carousel);
})();
