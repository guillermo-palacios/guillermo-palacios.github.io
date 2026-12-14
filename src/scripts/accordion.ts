// Highlights accordion (Experience): native <details> sharing a name, so the browser keeps only
// one open. As the design does, the open one cannot be closed, and below 1024 px the page scrolls
// to the row just opened (its top lands under the sticky header through scroll-padding-top).
// Browsers without exclusive <details> close the others here.
for (const group of document.querySelectorAll('[data-accordion]')) {
  const rows = [...group.querySelectorAll('details')];
  for (const row of rows) {
    row.querySelector('summary')?.addEventListener('click', (e) => {
      if (row.open) {
        e.preventDefault();
        return;
      }
      if (!matchMedia('(max-width: 1023px)').matches) return;
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => {
        row.scrollIntoView({
          behavior: smooth ? 'smooth' : 'auto',
          block: 'start',
        });
      }, 90);
    });
    row.addEventListener('toggle', () => {
      if (row.open) {
        for (const other of rows) if (other !== row) other.open = false;
      }
    });
  }
}
