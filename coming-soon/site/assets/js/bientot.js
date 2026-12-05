import { T, LANGS, PATHS, EMAIL_RE } from './texts.js';
import { fontReady, mesure, apply, clampNote } from './guides.js';

const doc = document.documentElement;
const STORE_KEY = 'da-lang';
let lang = LANGS.includes(doc.lang) ? doc.lang : 'fr';
let msgState = 'aide'; // aide | erreur | reseau
let sent = false;

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

const store = {
  get() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(STORE_KEY, v); } catch (e) {} }
};

/* ---------- Guías ---------- */
const box = $('.mot-box');
function measure() {
  if (box) apply(box, mesure(T[lang].mot));
}

let rz;
window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => box && clampNote(box)); });

/* ---------- Idioma ---------- */
function render() {
  const t = T[lang];
  doc.lang = lang;
  document.title = t.meta.title;
  $$('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
  $$('[data-t-label]').forEach((el) => { el.setAttribute('aria-label', t[el.dataset.tLabel]); });
  $$('.etapes li').forEach((li, i) => {
    const [nom, statut] = t.etapes[i];
    $('.e-nom', li).textContent = nom;
    $('.e-statut', li).textContent = statut;
  });
  $$('.lang a').forEach((a) => {
    if (a.hreflang === lang) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  const hidden = $('input[name="lang"]');
  if (hidden) hidden.value = lang;
  setMsg(msgState);
  if (sent) okText.textContent = t.ok;
  if (!busy) btnLabel.textContent = t.btn;
  else btnLabel.textContent = t.envoi;
  measure();
}

function choose(next, push) {
  if (!LANGS.includes(next)) return;
  store.set(next);
  if (next === lang) return;
  lang = next;
  if (push === 'push') history.pushState({ lang }, '', PATHS[lang] + location.hash);
  if (push === 'replace') history.replaceState({ lang }, '', PATHS[lang] + location.hash);
  render();
  fontReady().then(measure);
}

$$('.lang a').forEach((a) => {
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    choose(a.hreflang, 'push');
  });
});
window.addEventListener('popstate', () => {
  const found = LANGS.find((l) => PATHS[l] === location.pathname) || 'fr';
  choose(found);
});

/* ---------- Hora de Montréal ---------- */
const clock = $('.clock');
const fmt = (() => {
  try { return new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return null; }
})();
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

/* ---------- Formulario ---------- */
const form = $('.notify-form');
const input = $('#mail');
const msg = $('#pvm');
const btn = $('.go');
const btnLabel = $('.go-label');
const okBox = $('#ok');
const okText = $('.ok-text');
let busy = false;

function setMsg(state) {
  msgState = state;
  if (!msg) return;
  msg.textContent = T[lang][state];
  const bad = state !== 'aide';
  msg.classList.toggle('is-error', bad);
  input.classList.toggle('is-error', state === 'erreur');
  input.setAttribute('aria-invalid', state === 'erreur' ? 'true' : 'false');
}

function setBusy(on) {
  busy = on;
  btn.disabled = on;
  btn.setAttribute('aria-busy', on ? 'true' : 'false');
  btnLabel.textContent = on ? T[lang].envoi : T[lang].btn;
}

function success() {
  sent = true;
  form.hidden = true;
  okBox.classList.add('is-shown');
  okText.textContent = T[lang].ok;
  okBox.focus();
}

if (form) {
  form.noValidate = true;
  okText.textContent = '';
  if (location.hash === '#ok') success();

  input.addEventListener('input', () => { if (msgState !== 'aide') setMsg('aide'); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const email = input.value.trim();
    if (form.elements.website.value) { success(); return; } // honeypot: robot, on simule
    if (!EMAIL_RE.test(email)) { setMsg('erreur'); input.focus(); return; }
    setMsg('aide');
    setBusy(true);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await fetch(form.dataset.endpoint || form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, lang }),
        signal: ctrl.signal,
        credentials: 'omit'
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setBusy(false);
      success();
    } catch (err) {
      setBusy(false);
      setMsg('reseau');
    } finally {
      clearTimeout(timer);
    }
  });
}

/* ---------- Démarrage ---------- */
const stored = store.get();
if (stored && stored !== lang && LANGS.includes(stored) && location.pathname === PATHS.fr) {
  // Elección recordada: solo desde la raíz, nunca desde un enlace /en/ o /es/ explícito.
  choose(stored, 'replace');
}
fontReady().then(measure);
