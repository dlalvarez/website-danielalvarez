// Page d'attente « Bientôt » : guides mesurées, langue mémorisée, heure de Montréal, formulaire « Me prévenir ».
import { fontReady, mesure, apply, clampNote } from './bientot-guides.js';

const $ = (s, root = document) => root.querySelector(s);
const STORE_KEY = 'da-lang';
const lang = document.documentElement.lang;
const store = {
  get() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(STORE_KEY, v); } catch (e) {} }
};

/* ---------- Langue : lien normal + choix mémorisé (redirection seulement depuis l'accueil FR) ---------- */
document.querySelectorAll('.lang a').forEach((a) => a.addEventListener('click', () => store.set(a.hreflang)));
const stored = store.get();
if (stored && stored !== lang && location.pathname === '/') {
  const target = $(`.lang a[hreflang="${stored}"]`);
  if (target) location.replace(target.href);
}

/* ---------- Guides (recalculées avec la vraie police) ---------- */
const box = $('.mot-box');
const word = box && $('.mot', box).textContent;
const measure = () => box && apply(box, mesure(word));
fontReady().then(measure);
let rz;
window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => box && clampNote(box)); });

/* ---------- Heure de Montréal ---------- */
const clock = $('.clock');
let fmt = null;
try { fmt = new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) {}
function tick() {
  if (!fmt || !clock) return;
  const now = new Date();
  const time = $('time', clock);
  time.textContent = fmt.format(now);
  time.dateTime = now.toISOString();
  clock.hidden = false;
}
tick();
setInterval(tick, 15000);

/* ---------- Formulaire ---------- */
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/; // même regex que le tableau
const form = $('.notify-form');
if (form) {
  const T = form.dataset;
  const input = $('#mail');
  const msg = $('#pvm');
  const btn = $('.go', form);
  const btnLabel = $('.go-label', form);
  const okBox = $('#ok');
  const okText = $('.ok-text', okBox);
  let busy = false;

  const setMsg = (state) => {
    msg.textContent = T[state];
    msg.classList.toggle('is-error', state !== 'aide');
    input.classList.toggle('is-error', state === 'erreur');
    input.setAttribute('aria-invalid', state === 'erreur' ? 'true' : 'false');
    msg.dataset.state = state;
  };
  const setBusy = (on) => {
    busy = on;
    btn.disabled = on;
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
    btnLabel.textContent = on ? T.envoi : T.btn;
  };
  const success = () => {
    form.hidden = true;
    okBox.classList.add('is-shown');
    okText.textContent = okText.dataset.ok;
    okBox.focus();
  };

  form.noValidate = true;
  okText.textContent = ''; // rempli au succès, pour que role="status" l'annonce
  if (location.hash === '#ok') success();

  input.addEventListener('input', () => { if (msg.dataset.state && msg.dataset.state !== 'aide') setMsg('aide'); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const email = input.value.trim();
    if (form.elements.website.value) { success(); return; } // honeypot : robot probable
    if (!EMAIL_RE.test(email)) { setMsg('erreur'); input.focus(); return; }
    setMsg('aide');
    setBusy(true);
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, lang }),
        signal: AbortSignal.timeout(10000),
        credentials: 'omit'
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setBusy(false);
      success();
    } catch (err) {
      setBusy(false);
      setMsg('reseau');
    }
  });
}
