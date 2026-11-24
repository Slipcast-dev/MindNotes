const illustration = document.querySelector('[data-ink-art]');
const replay = document.querySelector('.ink-replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer;

function playIllustration() {
  observer?.disconnect();
  if (reducedMotion.matches) return;

  // Сброс позволяет заново запустить штрихи даже посреди предыдущего повтора.
  illustration.classList.remove('is-playing');
  void illustration.offsetWidth;
  illustration.classList.add('is-playing');
}

illustration.addEventListener('animationend', (event) => {
  if (event.animationName === 'ink-notes') {
    illustration.classList.remove('is-playing');
  }
});

replay.hidden = false;
replay.addEventListener('click', playIllustration);

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) playIllustration();
  }, { threshold: 0.45 });
  observer.observe(illustration);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) illustration.classList.remove('is-playing');
  });
}
