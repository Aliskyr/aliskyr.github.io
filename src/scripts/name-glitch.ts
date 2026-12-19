// Hover (or tap) on the big name: letters scramble and the name glitches, then it snaps back.

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@!?/\\<>{}[]=+*';
const DURATION_MS = 1600;
const FRAME_MS = 90;

export function startNameGlitch(nameEl: HTMLElement) {
  const lines = [...nameEl.querySelectorAll<HTMLElement>('[data-glitch-line]')];
  if (!lines.length) return;

  const originals = lines.map((l) => l.textContent ?? '');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer: number | undefined;
  let running = false;

  function setLine(i: number, text: string) {
    const line = lines[i]!;
    line.textContent = text;
    line.dataset.text = text; // used by the colored glitch layers in CSS
  }

  function finish() {
    window.clearInterval(timer);
    timer = undefined;
    originals.forEach((t, i) => setLine(i, t));
    nameEl.classList.remove('glitching');
    running = false;
  }

  function glitch() {
    if (running) return;
    running = true;
    nameEl.classList.add('glitching');

    if (reduceMotion) {
      window.setTimeout(finish, 300);
      return;
    }

    const start = performance.now();
    timer = window.setInterval(() => {
      const progress = (performance.now() - start) / DURATION_MS;
      if (progress >= 1) return finish();

      originals.forEach((text, i) => {
        // Letters lock back into place from left to right as time goes on.
        const locked = Math.floor(text.length * progress);
        let out = '';
        for (let c = 0; c < text.length; c++) {
          out += c < locked || text[c] === ' '
            ? text[c]
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setLine(i, out);
      });
    }, FRAME_MS);
  }

  originals.forEach((t, i) => setLine(i, t));
  nameEl.addEventListener('mouseenter', glitch);
  nameEl.addEventListener('pointerdown', glitch); // phones and tablets: tap the name
}
