// Flips data-motion="paused" on <html> and stores the choice under the key the anti-flicker
// script reads.
const motionButton = document.querySelector('[data-motion-toggle]');

motionButton?.addEventListener('click', () => {
  const root = document.documentElement;
  const pause = root.dataset['motion'] !== 'paused';
  if (pause) root.dataset['motion'] = 'paused';
  else delete root.dataset['motion'];
  try {
    if (pause) localStorage.setItem('motion', 'paused');
    else localStorage.removeItem('motion');
  } catch {
    // Storage blocked: the choice lasts until the next page load.
  }
});
