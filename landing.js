const diary = document.querySelector('[data-diary]');
const replay = document.querySelector('.diary-replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Ожидаем появления блока на экране, чтобы посетитель увидел раскрытие.
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    diary.classList.add('is-playing');
  }, { threshold: 0.45 });

  observer.observe(diary);
}

// Два кадра позволяют браузеру применить состояние без анимации перед повтором.
replay.hidden = false;
replay.addEventListener('click', () => {
  diary.classList.remove('is-playing');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => diary.classList.add('is-playing'));
  });
});
