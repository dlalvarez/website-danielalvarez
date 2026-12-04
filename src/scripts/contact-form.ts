/**
 * Formulaire de contact : validation partagée avec le serveur, envoi par fetch vers
 * PUBLIC_CONTACT_ENDPOINT, ou mode démo simulé quand la variable est absente (SPEC 06).
 */
import { validateContact, type ContactPayload } from '../utils/contact-validation';

// Fixé au build ; sans valeur, le formulaire fonctionne en mode démo.
const ENDPOINT: string = import.meta.env.PUBLIC_CONTACT_ENDPOINT || '';

export function initContactForm() {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const success = document.getElementById('contact-success');
  if (!form || !success) return;

  const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
  const mail = $<HTMLInputElement>('#c-mail');
  const msg = $<HTMLTextAreaElement>('#c-msg');
  const ok = $<HTMLInputElement>('#c-ok');
  const box = $('#form-errors');
  const sendBtn = $<HTMLButtonElement>('[data-send]');
  const busyBtn = $<HTMLButtonElement>('[data-busy]');
  const sendError = $('#send-error');
  const status = $('[data-status]');
  const counter = $('[data-count]', form);
  const IDLE_NOTE = status.textContent ?? '';
  const loadedAt = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;

  msg.addEventListener('input', () => (counter.textContent = String(msg.value.length)));

  const setInvalid = (el: HTMLElement, hintId: string, invalid: boolean) => {
    el.setAttribute('aria-invalid', String(invalid));
    $(hintId).hidden = !invalid;
  };

  function readPayload(): ContactPayload {
    const d = new FormData(form!);
    const str = (k: string) => String(d.get(k) ?? '');
    return {
      nom: str('nom'),
      mail: str('mail'),
      entreprise: str('entreprise'),
      type: str('type'),
      budget: str('budget'),
      delai: str('delai'),
      message: str('message'),
      consentement: ok.checked,
      website: str('website'),
      elapsedMs: Date.now() - loadedAt,
      lang: (document.documentElement.lang || 'fr') as ContactPayload['lang'],
    };
  }

  function validate() {
    const e = validateContact(readPayload());
    const errors: Array<{ id: string; label: string }> = [];
    setInvalid(mail, '#e-mail', !!e.mail);
    setInvalid(msg, '#e-msg', !!e.message);
    setInvalid(ok, '#e-ok', !!e.consentement);
    if (e.mail) errors.push({ id: 'c-mail', label: e.mail });
    if (e.message) errors.push({ id: 'c-msg', label: e.message });
    if (e.consentement) errors.push({ id: 'c-ok', label: e.consentement });
    return errors;
  }

  function showErrors(errors: Array<{ id: string; label: string }>) {
    if (!errors.length) {
      box.hidden = true;
      return;
    }
    $('.errtitle', box).textContent = `${errors.length} champ${errors.length > 1 ? 's' : ''} à corriger avant l'envoi :`;
    const ul = $('ul', box);
    ul.replaceChildren(
      ...errors.map((e) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${e.id}`;
        a.textContent = e.label;
        li.append(a);
        return li;
      }),
    );
    box.hidden = false;
  }

  function setBusy(busy: boolean) {
    sendBtn.hidden = busy;
    busyBtn.hidden = !busy;
    form!.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((el) => {
      if (el instanceof HTMLSelectElement) el.disabled = busy;
      else if (el.type === 'checkbox') el.disabled = busy;
      else el.readOnly = busy;
    });
    status.textContent = busy ? 'Merci de patienter, ne fermez pas la page.' : IDLE_NOTE;
  }

  function showSuccess(demo: boolean) {
    // Réactiver les champs d'abord : FormData ignore les <select> désactivés.
    setBusy(false);
    const data = new FormData(form!);
    $('[data-name]', success!).textContent = String(data.get('nom') || '').split(' ')[0] || 'vous';
    // Libellés visibles (pas les identifiants) pour le récapitulatif.
    const label = (name: string) => {
      const sel = form!.elements.namedItem(name) as HTMLSelectElement;
      return sel.value ? sel.selectedOptions[0].textContent || '—' : '—';
    };
    $('[data-type]', success!).textContent = label('type') + (data.get('entreprise') ? ` — ${data.get('entreprise')}` : '');
    $('[data-budget]', success!).textContent = label('budget');
    $('[data-delai]', success!).textContent = label('delai');
    $('[data-demo]', success!).hidden = !demo;
    form!.hidden = true;
    success!.hidden = false;
    success!.focus?.();
  }

  async function submit() {
    sendError.hidden = true;
    setBusy(true);
    if (!ENDPOINT) {
      // Mode démo : aucun envoi réseau.
      timer = setTimeout(() => showSuccess(true), 1600);
      return;
    }
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(readPayload()),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok === true) {
        showSuccess(false);
      } else if (res.status === 400 && data?.errors) {
        setBusy(false);
        const e = data.errors as Record<string, string>;
        setInvalid(mail, '#e-mail', !!e.mail);
        setInvalid(msg, '#e-msg', !!e.message);
        setInvalid(ok, '#e-ok', !!e.consentement);
        const list: Array<{ id: string; label: string }> = [];
        if (e.mail) list.push({ id: 'c-mail', label: e.mail });
        if (e.message) list.push({ id: 'c-msg', label: e.message });
        if (e.consentement) list.push({ id: 'c-ok', label: e.consentement });
        if (e.type) list.push({ id: 'c-type', label: e.type });
        if (list.length) showErrors(list);
        else failSend();
      } else {
        failSend();
      }
    } catch {
      failSend();
    }
  }

  // Le formulaire garde les données saisies ; on affiche l'erreur avec le courriel de secours.
  function failSend() {
    setBusy(false);
    sendError.hidden = false;
    sendError.scrollIntoView({ block: 'center' });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = validate();
    showErrors(errors);
    sendError.hidden = true;
    if (errors.length) {
      box.scrollIntoView({ block: 'center' });
      return;
    }
    submit();
  });

  $('[data-again]', success).addEventListener('click', () => {
    clearTimeout(timer);
    form.reset();
    counter.textContent = '0';
    [mail, msg, ok].forEach((el) => el.setAttribute('aria-invalid', 'false'));
    form.querySelectorAll<HTMLElement>('.msg').forEach((m) => (m.hidden = true));
    sendError.hidden = true;
    success.hidden = true;
    form.hidden = false;
    $<HTMLInputElement>('#c-nom').focus();
  });
}
