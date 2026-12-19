// "Spot the phish" mini game. Samples come from src/data/site.ts.

type Sample = { from: string; subject: string; body: string; isPhish: boolean; why: string };

export function startPhishGame(root: HTMLElement) {
  const samples: Sample[] = JSON.parse(root.dataset.samples ?? '[]');
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;

  const from = $('[data-from]');
  const subject = $('[data-subject]');
  const body = $('[data-body]');
  const result = $('[data-result]');
  const verdict = $('[data-verdict]');
  const why = $('[data-why]');
  const progress = $('[data-progress]');
  const score = $('[data-score]');
  const choices = $('[data-choices]');
  const next = $<HTMLButtonElement>('[data-next]');
  const card = $('[data-card]');
  const end = $('[data-end]');
  const finalScore = $('[data-final]');
  const restart = $<HTMLButtonElement>('[data-restart]');

  let index = 0;
  let points = 0;
  let answered = false;

  function show() {
    const s = samples[index];
    if (!s) return;
    answered = false;
    from.textContent = s.from;
    subject.textContent = s.subject;
    body.textContent = s.body;
    progress.textContent = `${index + 1} / ${samples.length}`;
    score.textContent = `Score ${points}`;
    result.hidden = true;
    choices.hidden = false;
    card.hidden = false;
    end.hidden = true;
  }

  function answer(saysPhish: boolean) {
    if (answered) return;
    answered = true;
    const s = samples[index]!;
    const correct = saysPhish === s.isPhish;
    if (correct) points++;
    verdict.textContent = correct
      ? `Correct, this one is ${s.isPhish ? 'phishing' : 'legit'}.`
      : `Not quite, this one is ${s.isPhish ? 'phishing' : 'legit'}.`;
    verdict.className = correct ? 'verdict ok' : 'verdict bad';
    why.textContent = s.why;
    score.textContent = `Score ${points}`;
    next.textContent = index === samples.length - 1 ? 'See my score' : 'Next email';
    choices.hidden = true;
    result.hidden = false;
    next.focus();
  }

  root.querySelectorAll<HTMLButtonElement>('[data-answer]').forEach((btn) =>
    btn.addEventListener('click', () => answer(btn.dataset.answer === 'phish')),
  );

  next.addEventListener('click', () => {
    if (index < samples.length - 1) {
      index++;
      show();
    } else {
      card.hidden = true;
      end.hidden = false;
      finalScore.textContent = `You scored ${points} out of ${samples.length}.`;
      restart.focus();
    }
  });

  restart.addEventListener('click', () => {
    index = 0;
    points = 0;
    show();
  });

  show();
}
