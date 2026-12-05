import { T } from '/assets/js/texts.js';
import { fontReady, mesure, apply } from '/assets/js/guides.js';
const lang = new URLSearchParams(location.search).get('lang') || 'fr';
document.documentElement.lang = lang;
document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[lang][el.dataset.t]; });
await fontReady();
await document.fonts.ready;
apply(document.querySelector('.mot-box'), mesure(T[lang].mot));
document.body.dataset.ready = '1';
