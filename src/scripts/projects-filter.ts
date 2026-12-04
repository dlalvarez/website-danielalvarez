export function initProjectsFilter() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const items = document.querySelectorAll<HTMLLIElement>('li[data-disciplines]');
  const count = document.querySelector<HTMLElement>('[data-count]');
  if (!buttons.length) return;

  const apply = (filter: string) => {
    let visible = 0;
    let label = '';
    items.forEach((li) => {
      const show = filter === 'all' || (li.dataset.disciplines ?? '').split('|').includes(filter);
      li.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach((b) => {
      const on = b.dataset.filter === filter;
      b.setAttribute('aria-pressed', String(on));
      if (on) label = b.dataset.label ?? '';
    });
    if (count) {
      const noun = visible > 1 ? count.dataset.many : count.dataset.one;
      count.textContent = `${visible} ${noun}${filter === 'all' ? '' : ` ${count.dataset.in} ${label}`}`;
    }
  };

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter ?? 'all')));
}
