// MoodNest coverflow (sections/Projects). The markup works without JS: the screenshots sit in
// the fan with one in front (data-pos -2 ... 2). This turns each screenshot into a button that
// brings it to the front, wires the round arrows and the dots, and keeps the names, aria-current,
// aria-pressed and the caption (a polite live region: the counter and the name) in step. The fan
// moves only through CSS transitions, which prefers-reduced-motion turns off.
for (const root of document.querySelectorAll<HTMLElement>('[data-coverflow]')) {
  const slides = [...root.querySelectorAll<HTMLElement>('.cfi')];
  const dots = [...root.querySelectorAll<HTMLElement>('[data-go]')];
  const outN = root.querySelector('[data-caption-n]');
  const outName = root.querySelector('[data-caption-name]');
  const { current = '', show = '', counter = '' } = root.dataset;
  const total = slides.length;
  const fill = (text: string, i: number) =>
    text
      .replace('{n}', String(i + 1))
      .replace('{caption}', slides[i]?.dataset.caption ?? '');
  let front = 0;

  const go = (i: number) => {
    front = (i + total) % total;
    slides.forEach((slide, j) => {
      const pos = ((j - front + total + 2) % total) - 2;
      slide.dataset.pos = String(pos);
      slide.setAttribute('aria-label', fill(pos ? show : current, j));
      if (pos) slide.removeAttribute('aria-current');
      else slide.setAttribute('aria-current', 'true');
    });
    dots.forEach((dot, j) =>
      dot.setAttribute('aria-pressed', String(j === front)),
    );
    const n = fill(counter, front);
    const name = slides[front]?.dataset.caption ?? '';
    if (outN && outN.textContent?.trim() !== n) outN.textContent = n;
    if (outName && outName.textContent?.trim() !== name)
      outName.textContent = name;
  };

  slides.forEach((slide, j) => {
    slide.setAttribute('role', 'button');
    slide.tabIndex = 0;
    slide.addEventListener('click', () => go(j));
    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go(j);
      }
    });
  });
  dots.forEach((dot, j) => dot.addEventListener('click', () => go(j)));
  for (const button of root.querySelectorAll<HTMLElement>('[data-step]')) {
    button.addEventListener('click', () =>
      go(front + Number(button.dataset.step)),
    );
  }
  go(
    Math.max(
      0,
      slides.findIndex((slide) => slide.dataset.pos === '0'),
    ),
  );
}
