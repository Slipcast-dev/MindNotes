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

// Элементы проявляются один раз при первом попадании в видимую область.
const inkReveals = document.querySelectorAll('[data-ink-reveal]');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace('ink-pending', 'ink-revealing');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of inkReveals) {
    element.classList.add('ink-pending');
    revealObserver.observe(element);
  }
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    revealObserver.disconnect();
    for (const element of inkReveals) {
      element.classList.remove('ink-pending', 'ink-revealing');
    }
  });
}
