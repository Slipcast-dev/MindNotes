const illustration = document.querySelector('[data-ink-art]');
const inkReveals = document.querySelectorAll('[data-ink-reveal]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const heroThreshold = 0.45;
  const revealThreshold = 0.12;
  let heroPlayed = false;

  const heroObserver = new IntersectionObserver(([entry]) => {
    if (reducedMotion.matches) return;
    if (!entry.isIntersecting) {
      heroPlayed = false;
      illustration.classList.remove('is-playing');
    } else if (!heroPlayed && entry.intersectionRatio >= heroThreshold) {
      heroPlayed = true;
      illustration.classList.add('is-playing');
    }
  }, { threshold: [0, heroThreshold] });

  // Сбрасываем проявление, когда элемент полностью покидает экран.
  const revealObserver = new IntersectionObserver((entries) => {
    if (reducedMotion.matches) return;
    for (const entry of entries) {
      const classes = entry.target.classList;
      if (!entry.isIntersecting) {
        classes.remove('ink-revealing');
        classes.add('ink-pending');
      } else if (entry.intersectionRatio >= revealThreshold) {
        classes.replace('ink-pending', 'ink-revealing');
      }
    }
  }, { threshold: [0, revealThreshold] });

  illustration.addEventListener('animationend', (event) => {
    if (event.animationName === 'ink-ribbon') illustration.classList.remove('is-playing');
  });

  function syncMotionPreference() {
    if (reducedMotion.matches) {
      heroObserver.disconnect();
      revealObserver.disconnect();
      heroPlayed = false;
      illustration.classList.remove('is-playing');
      for (const element of inkReveals) element.classList.remove('ink-pending', 'ink-revealing');
      return;
    }

    heroObserver.observe(illustration);
    for (const element of inkReveals) {
      element.classList.add('ink-pending');
      revealObserver.observe(element);
    }
  }

  syncMotionPreference();
  reducedMotion.addEventListener('change', syncMotionPreference);
}
