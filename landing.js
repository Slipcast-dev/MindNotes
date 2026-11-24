const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const tabList = document.querySelector('[role="tablist"]');

// При выборе вкладки синхронизируем видимость панели и положение фокуса.
function activateTab(selectedTab, focusTab = false) {
  for (const tab of tabs) {
    const selected = tab === selectedTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  }

  if (focusTab) selectedTab.focus();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => activateTab(tab));
}

// Стрелки и Home/End позволяют переключать вкладки с клавиатуры.
tabList.addEventListener('keydown', (event) => {
  const currentIndex = tabs.indexOf(event.target);
  const lastIndex = tabs.length - 1;
  const nextPositions = {
    ArrowLeft: (currentIndex + lastIndex) % tabs.length,
    ArrowRight: (currentIndex + 1) % tabs.length,
    Home: 0,
    End: lastIndex,
  };
  if (currentIndex < 0 || !Object.hasOwn(nextPositions, event.key)) return;
  event.preventDefault();
  activateTab(tabs[nextPositions[event.key]], true);
});

// Внутренняя ссылка открывает вкладку, содержащую нужный пример.
for (const link of document.querySelectorAll('[data-open-tab]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const tab = document.getElementById(link.dataset.openTab + '-tab');
    activateTab(tab, true);
  });
}
