export function initProjectsFilter() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const items = document.querySelectorAll<HTMLLIElement>('li[data-disciplines]');
  const count = document.querySelector<HTMLElement>('[data-count]');
  if (!buttons.length) return;

  const apply = (filter: string) => {
    let visible = 0;
    items.forEach((li) => {
      const show = filter === 'Tous' || (li.dataset.disciplines ?? '').split('|').includes(filter);
      li.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    if (count) {
      count.textContent = `${visible} ${visible > 1 ? 'projets' : 'projet'}${filter === 'Tous' ? '' : ` en ${filter}`}`;
    }
  };

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter ?? 'Tous')));
}
