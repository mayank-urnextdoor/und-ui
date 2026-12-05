// Template thumbnails: each is a live iframe of the template frame, so load it only when the card
// scrolls near the viewport, a few at a time, and never on slow or data-saver connections.
const frames = [...document.querySelectorAll('iframe[data-src]')];
const conn = navigator.connection;
const lite = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));
if (frames.length && !lite && 'IntersectionObserver' in window) {
  const queue = [];
  let busy = 0;
  const MAX = 3;
  const pump = () => {
    while (busy < MAX && queue.length) {
      const f = queue.shift();
      busy++;
      const done = () => { busy--; pump(); };
      f.addEventListener('load', done, { once: true });
      f.src = f.dataset.src;
      f.removeAttribute('data-src');
    }
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      queue.push(e.target);
    }
    pump();
  }, { rootMargin: '200px 0px' });
  frames.forEach((f) => io.observe(f));
}
