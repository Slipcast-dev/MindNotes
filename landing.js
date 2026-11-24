const illustration = document.querySelector('[data-ink-art]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (!reducedMotion.matches) illustration.classList.add('is-playing');
  }, { threshold: 0.45 });

  // После движения закладки заменяем временные слои исходным рисунком.
  illustration.addEventListener('animationend', (event) => {
    if (event.animationName === 'ink-ribbon') illustration.classList.remove('is-playing');
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) illustration.classList.remove('is-playing');
  });
  observer.observe(illustration);
}
