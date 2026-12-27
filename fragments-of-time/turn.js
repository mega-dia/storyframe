// Turns the two 3D previews while the visitor scrolls.
// Each picture has one sheet with 24 views (6 across, 4 down). Without JavaScript, or with reduced motion, the still picture stays.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const COLS = 6, ROWS = 4, LAST = COLS * ROWS - 1;
  const shots = [...document.querySelectorAll(".shot[data-turn]")].map(el => ({ el, now: 0, drawn: -1 }));
  let running = false;

  // 0 when the picture enters at the bottom of the screen, 1 when its middle reaches the upper half
  const goal = s => {
    const r = s.el.getBoundingClientRect(), vh = innerHeight;
    return Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.55 + r.height / 2))) * LAST;
  };
  const draw = s => {
    const i = Math.round(s.now);
    if (i === s.drawn) return;
    const w = s.sheet.naturalWidth / COLS, h = s.sheet.naturalHeight / ROWS;
    s.ctx.drawImage(s.sheet, (i % COLS) * w, Math.floor(i / COLS) * h, w, h, 0, 0, w, h);
    s.drawn = i;
  };
  const tick = () => {
    let moving = false;
    for (const s of shots) {
      if (!s.ctx) continue;
      const d = goal(s) - s.now;
      if (Math.abs(d) > 0.05) { s.now += d * 0.14; moving = true; }
      draw(s);
    }
    running = moving;
    if (moving) requestAnimationFrame(tick);
  };
  const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  const load = s => {
    const sheet = new Image();
    sheet.onload = () => {
      const c = document.createElement("canvas");
      c.width = sheet.naturalWidth / COLS; c.height = sheet.naturalHeight / ROWS;
      c.setAttribute("aria-hidden", "true");
      s.sheet = sheet; s.ctx = c.getContext("2d"); s.now = goal(s);
      draw(s);
      s.el.querySelector("img").after(c);
      wake();
    };
    sheet.src = s.el.dataset.turn;
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    load(shots.find(s => s.el === e.target));
  }), { rootMargin: "1200px" });
  shots.forEach(s => io.observe(s.el));
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", wake);
})();
