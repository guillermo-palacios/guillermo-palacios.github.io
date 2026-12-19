// Sliding carousels (ui/Marquee), as the design's script: each row advances by itself, can be
// dragged with inertia or scrolled with a horizontal wheel, and waits 1.4 s after being touched.
// It also pauses on hover, while keyboard focus is inside its group (which becomes focusable),
// off screen and with data-motion="paused" (the footer's pause button). With reduced motion it
// does not start, and global.css shows the chips in static rows.
// It starts after the load event, so nothing moves while the page loads, and it never reads the
// layout itself: each row's width comes from a ResizeObserver, which reports it once the browser
// has laid the page out (no forced reflow), and again when the fonts or the viewport change it.

interface Drag {
  id: number;
  x0: number;
  start: number;
  lastX: number;
  lastT: number;
  v: number;
}

interface Row {
  mt: HTMLElement;
  first: Element;
  group: HTMLElement;
  x: number;
  width: number;
  duration: number;
  reverse: boolean;
  vel: number;
  hold: number;
  hover: boolean;
  visible: boolean;
  drag: Drag | null;
}

const HOLD_MS = 1400;

const init = () => {
  const root = document.documentElement;
  const rows: Row[] = [];
  const focused = new WeakSet<Element>();
  let raf = 0;
  let last = 0;

  const apply = (row: Row) => {
    row.mt.style.transform = `translate3d(${(-row.x).toFixed(2)}px,0,0)`;
  };

  // Keeps x within one group width, moving the drag origin along so dragging stays continuous.
  const wrap = (row: Row) => {
    if (!row.width) return;
    const shift = Math.floor(row.x / row.width) * row.width;
    row.x -= shift;
    if (row.drag) row.drag.start -= shift;
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    let active = false;
    for (const row of rows) {
      if (!row.visible || !row.width || row.drag) continue;
      active = true;
      if (Math.abs(row.vel) > 0.02) {
        row.x += row.vel * dt * 1000;
        row.vel *= 0.94 ** (dt * 60);
      } else {
        row.vel = 0;
        const paused =
          row.hover ||
          focused.has(row.group) ||
          now < row.hold ||
          root.dataset['motion'] === 'paused';
        if (paused) continue;
        row.x += ((row.reverse ? -1 : 1) * row.width * dt) / row.duration;
      }
      wrap(row);
      apply(row);
    }
    raf = active ? requestAnimationFrame(tick) : 0;
  };

  const start = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const row = rows.find(({ mt }) => mt.parentElement === entry.target);
      if (row) row.visible = entry.isIntersecting;
    }
    start();
  });

  // Border box: the group's width includes its right padding, the gap before the copy. Reads
  // every size first, then writes; a reversed row starts half a group in, as global.css holds
  // it until now.
  const sizes = new ResizeObserver((entries) => {
    const widths = entries.map((entry) => ({
      row: rows.find(({ first }) => first === entry.target),
      width: entry.borderBoxSize[0]?.inlineSize ?? 0,
    }));
    for (const { row, width } of widths) {
      if (!row) continue;
      if (!row.width && row.reverse) row.x = width / 2;
      row.width = width;
      wrap(row);
      apply(row);
    }
    start();
  });

  for (const el of document.querySelectorAll<HTMLElement>('.mq')) {
    const mt = el.querySelector<HTMLElement>('.mt');
    const first = mt?.firstElementChild;
    const group = el.closest<HTMLElement>('.mqf');
    if (!mt || !first || !group) continue;

    const row: Row = {
      mt,
      first,
      group,
      x: 0,
      width: 0,
      duration: Number(el.dataset['dur']) || 40,
      reverse: 'rev' in el.dataset,
      vel: 0,
      hold: 0,
      hover: false,
      visible: false,
      drag: null,
    };
    rows.push(row);
    el.classList.add('mq-js');
    visibility.observe(el);
    sizes.observe(first);

    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') row.hover = true;
    });
    el.addEventListener('pointerleave', () => {
      row.hover = false;
    });
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      row.drag = {
        id: e.pointerId,
        x0: e.clientX,
        start: row.x,
        lastX: e.clientX,
        lastT: performance.now(),
        v: 0,
      };
      row.vel = 0;
      el.setPointerCapture(e.pointerId);
      el.classList.add('mq-drag');
    });
    el.addEventListener('pointermove', (e) => {
      const drag = row.drag;
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now();
      drag.v =
        (0.8 * (drag.lastX - e.clientX)) / Math.max(1, now - drag.lastT) +
        0.2 * drag.v;
      drag.lastX = e.clientX;
      drag.lastT = now;
      row.x = drag.start - (e.clientX - drag.x0);
      wrap(row);
      apply(row);
    });
    const end = (e: PointerEvent) => {
      const drag = row.drag;
      if (!drag || e.pointerId !== drag.id) return;
      row.vel = performance.now() - drag.lastT < 80 ? drag.v : 0;
      row.drag = null;
      row.hold = performance.now() + HOLD_MS;
      el.classList.remove('mq-drag');
      start();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
    el.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        row.x += e.deltaX;
        row.hold = performance.now() + HOLD_MS;
        wrap(row);
        apply(row);
        start();
      },
      { passive: false },
    );

    if (!group.hasAttribute('tabindex')) {
      group.tabIndex = 0;
      group.addEventListener('focusin', () => focused.add(group));
      group.addEventListener('focusout', (e) => {
        if (!(
          e.relatedTarget instanceof Node && group.contains(e.relatedTarget)
        )) {
          focused.delete(group);
        }
      });
    }
  }
};

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (document.readyState === 'complete') init();
  else addEventListener('load', init, { once: true });
}
