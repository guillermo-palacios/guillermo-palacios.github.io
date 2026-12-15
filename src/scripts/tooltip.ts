// Esc hides the tooltips on show (ui/Tooltip) without moving the pointer or the focus (WCAG
// 1.4.13). A hidden one comes back once both the pointer and the focus have left its control.
const tooltips = document.querySelectorAll<HTMLElement>('[data-tt]');
const isOpen = (tt: HTMLElement) =>
  tt.matches(':hover') || tt.querySelector(':focus-visible') !== null;

document.addEventListener('keydown', ({ key }) => {
  if (key !== 'Escape') return;
  tooltips.forEach((tt) => {
    if (isOpen(tt)) tt.dataset['tipOff'] = '';
  });
});

tooltips.forEach((tt) => {
  const reset = () => {
    if (!isOpen(tt)) delete tt.dataset['tipOff'];
  };
  tt.addEventListener('pointerleave', reset);
  tt.addEventListener('focusout', reset);
});
