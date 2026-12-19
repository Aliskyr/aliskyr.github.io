// Full-screen field of random characters where your name and skills pop up in green.

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const FRAME_MS = 140;
const DENSITY = 0.55;
const MAX_WORDS = 6;

type Word = { text: string; x: number; y: number; ttl: number; isName: boolean };
type Box = { x0: number; y0: number; x1: number; y1: number };

export function startAsciiField(hero: HTMLElement) {
  const field = hero.querySelector<HTMLPreElement>('[data-field]');
  if (!field) return;

  const name = (hero.dataset.name ?? '').toUpperCase();
  const skills: string[] = JSON.parse(hero.dataset.skills ?? '[]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cols = 0;
  let rows = 0;
  let charW = 7;
  let lineH = 13;
  let blocked: Box[] = [];
  let words: Word[] = [];
  let untilName = 0;
  let timer: number | undefined;
  let visible = true;

  function measure() {
    const probe = document.createElement('span');
    probe.textContent = 'M'.repeat(100);
    field!.replaceChildren(probe);
    charW = probe.getBoundingClientRect().width / 100 || 7;
    lineH = parseFloat(getComputedStyle(field!).lineHeight) || 13;
    cols = Math.ceil(hero.clientWidth / charW) + 1;
    rows = Math.ceil(hero.clientHeight / lineH) + 1;

    // Keep green words away from the big name and other overlay text.
    const heroRect = hero.getBoundingClientRect();
    blocked = [...hero.querySelectorAll<HTMLElement>('[data-keep-clear]')].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x0: Math.floor((r.left - heroRect.left) / charW) - 2,
        x1: Math.ceil((r.right - heroRect.left) / charW) + 2,
        y0: Math.floor((r.top - heroRect.top) / lineH) - 1,
        y1: Math.ceil((r.bottom - heroRect.top) / lineH) + 1,
      };
    });
    words = words.filter((w) => w.x + w.text.length < cols && w.y < rows);
  }

  function fits(text: string, x: number, y: number) {
    const x1 = x + text.length;
    const hitsOverlay = blocked.some((b) => y >= b.y0 && y <= b.y1 && x1 >= b.x0 && x <= b.x1);
    const hitsWord = words.some((w) => w.y === y && x1 + 2 >= w.x && w.x + w.text.length + 2 >= x);
    return !hitsOverlay && !hitsWord;
  }

  function spawn() {
    let text: string;
    if (name && untilName <= 0 && !words.some((w) => w.isName)) {
      text = name;
      untilName = 6;
    } else {
      text = skills[Math.floor(Math.random() * skills.length)] ?? '';
      untilName--;
    }
    if (!text || text.length > cols - 4 || words.some((w) => w.text === text)) return;
    for (let attempt = 0; attempt < 30; attempt++) {
      const x = 2 + Math.floor(Math.random() * (cols - 4 - text.length));
      const y = 1 + Math.floor(Math.random() * Math.max(1, rows - 2));
      if (fits(text, x, y)) {
        words.push({ text, x, y, ttl: 10 + Math.floor(Math.random() * 8), isName: text === name });
        return;
      }
    }
  }

  function randomChar() {
    return Math.random() < DENSITY ? CHARS[Math.floor(Math.random() * CHARS.length)] : ' ';
  }

  function draw() {
    if (words.length < MAX_WORDS && Math.random() < 0.4) spawn();

    const byRow = new Map<number, Word[]>();
    for (const w of words) {
      const list = byRow.get(w.y) ?? [];
      list.push(w);
      byRow.set(w.y, list);
    }

    let html = '';
    for (let y = 0; y < rows; y++) {
      const rowWords = (byRow.get(y) ?? []).sort((a, b) => a.x - b.x);
      let x = 0;
      for (const w of rowWords) {
        while (x < w.x) { html += randomChar(); x++; }
        html += `<span class="${w.isName ? 'pop pop-name' : 'pop'}">${w.text}</span>`;
        x += w.text.length;
      }
      while (x < cols) { html += randomChar(); x++; }
      html += '\n';
    }
    field!.innerHTML = html;

    for (const w of words) w.ttl--;
    words = words.filter((w) => w.ttl > 0);
  }

  function start() {
    if (timer === undefined && visible && !document.hidden && !reduceMotion) {
      timer = window.setInterval(draw, FRAME_MS);
    }
  }
  function stop() {
    if (timer !== undefined) { window.clearInterval(timer); timer = undefined; }
  }

  measure();
  if (reduceMotion) {
    // Show one still frame with a few words for people who prefer less motion.
    for (let i = 0; i < 8; i++) spawn();
  }
  draw();
  start();

  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { measure(); draw(); }, 150);
  });

  // Pause the animation when the hero is off screen or the tab is hidden.
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) start(); else stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
}
