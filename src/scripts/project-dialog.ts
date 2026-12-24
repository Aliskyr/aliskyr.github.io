// Opens a project's details (explanation + screenshots) in a dialog when its card is clicked.

export function startProjectDialogs() {
  document.querySelectorAll<HTMLButtonElement>('[data-open-project]').forEach((btn) => {
    const dialog = document.getElementById(`project-${btn.dataset.openProject}`) as HTMLDialogElement | null;
    if (!dialog) return;

    btn.addEventListener('click', () => {
      dialog.showModal();
      document.body.classList.add('no-scroll');
    });

    dialog.querySelectorAll<HTMLElement>('[data-close]').forEach((el) =>
      el.addEventListener('click', () => dialog.close()),
    );

    // Clicking the dark area around the panel closes it.
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('no-scroll');
      btn.focus();
    });
  });
}
