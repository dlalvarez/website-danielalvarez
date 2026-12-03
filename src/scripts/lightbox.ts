import type { GalleryItem } from '../types';

export function initLightbox() {
  const root = document.querySelector<HTMLElement>('[data-lightbox]');
  const raw = document.getElementById('gallery-data')?.textContent;
  if (!root || !raw) return;

  const items: GalleryItem[] = JSON.parse(raw);
  const slides = root.querySelectorAll<HTMLElement>('[data-slide]');
  const num = root.querySelector<HTMLElement>('[data-num]')!;
  const proj = root.querySelector<HTMLElement>('[data-projet]')!;
  const titre = root.querySelector<HTMLElement>('[data-titre]')!;
  const desc = root.querySelector<HTMLElement>('[data-desc]')!;
  const closeLink = root.querySelector<HTMLAnchorElement>('[data-close]')!;
  const n = items.length;

  const fromQuery = Number(new URLSearchParams(location.search).get('i'));
  let i = Number.isInteger(fromQuery) && fromQuery >= 1 && fromQuery <= n ? fromQuery - 1 : Number(root.dataset.start ?? 0);

  const render = () => {
    slides.forEach((s, k) => (s.hidden = k !== i));
    num.textContent = String(i + 1).padStart(2, '0');
    proj.textContent = items[i].project;
    titre.textContent = items[i].title;
    desc.textContent = items[i].description;
  };
  const go = (d: number) => {
    i = (i + d + n) % n;
    render();
  };

  root.querySelector('[data-prev]')!.addEventListener('click', () => go(-1));
  root.querySelector('[data-next]')!.addEventListener('click', () => go(1));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'Escape') closeLink.click();
  });
  // Retour à la page d'origine si possible.
  closeLink.addEventListener('click', (e) => {
    if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });
  render();
  (root.querySelector('[data-next]') as HTMLElement).focus();
}
