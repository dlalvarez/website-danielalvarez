export function initBeforeAfter() {
  document.querySelectorAll<HTMLElement>('[data-compare]').forEach((root) => {
    const range = root.querySelector<HTMLInputElement>('[data-range]')!;
    const after = root.querySelector<HTMLElement>('[data-after]')!;
    const handle = root.querySelector<HTMLElement>('[data-handle]')!;
    const update = () => {
      const pos = `${range.value}%`;
      after.style.clipPath = `inset(0 0 0 ${pos})`;
      handle.style.left = pos;
      range.setAttribute('aria-valuetext', `${range.value} % de l’écran montre la version avant`);
    };
    range.addEventListener('input', update);
    update();
  });
}
