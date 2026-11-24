const mindNotesRepository = 'Slipcast-dev/MindNotes';
const releaseKinds = {
  app: { tag: 'v', filename: 'MindNotes-' },
  webclipper: { tag: 'webclipper-v', filename: 'MindNotes-Web-Clipper-' },
  github: { tag: 'github-v', filename: 'MindNotes-GitHub-' },
};

async function latestDownload(kind, fallbackUrl) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    // Репозиторий ведёт отдельный номер версии для приложения и каждого плагина.
    const response = await fetch(
      `https://raw.githubusercontent.com/${mindNotesRepository}/badges/${kind}-version.json`,
      { cache: 'no-store', signal: controller.signal },
    );
    if (!response.ok) return fallbackUrl;

    const { message: version } = await response.json();
    if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) return fallbackUrl;
    const { tag, filename } = releaseKinds[kind];
    return `https://github.com/${mindNotesRepository}/releases/download/${tag}${version}/${filename}${version}.dmg`;
  } catch {
    return fallbackUrl;
  } finally {
    clearTimeout(timeout);
  }
}

for (const link of document.querySelectorAll('a[data-release]')) {
  link.addEventListener('click', async (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (link.hasAttribute('aria-busy')) return;
    link.setAttribute('aria-busy', 'true');
    const url = await latestDownload(link.dataset.release, link.href);
    link.removeAttribute('aria-busy');
    window.location.assign(url);
  });
}
