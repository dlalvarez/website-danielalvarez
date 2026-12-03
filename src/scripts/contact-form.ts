/**
 * Formulaire de contact (prototype) : validation côté client, envoi simulé.
 * Brancher un vrai endpoint dans `submit()` quand il existera.
 */
const MIN_MESSAGE = 20;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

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
  const status = $('[data-status]');
  const counter = $('[data-count]', form);
  const IDLE_NOTE = status.textContent ?? '';
  let timer: ReturnType<typeof setTimeout> | undefined;

  msg.addEventListener('input', () => (counter.textContent = String(msg.value.length)));

  const setInvalid = (el: HTMLElement, hintId: string, invalid: boolean) => {
    el.setAttribute('aria-invalid', String(invalid));
    $(hintId).hidden = !invalid;
  };

  function validate() {
    const errors: Array<{ id: string; label: string }> = [];
    const mailBad = !EMAIL_RE.test(mail.value.trim());
    const msgBad = msg.value.trim().length < MIN_MESSAGE;
    const okBad = !ok.checked;
    setInvalid(mail, '#e-mail', mailBad);
    setInvalid(msg, '#e-msg', msgBad);
    setInvalid(ok, '#e-ok', okBad);
    if (mailBad) errors.push({ id: 'c-mail', label: mail.value ? 'Courriel incomplet' : 'Courriel requis' });
    if (msgBad) errors.push({ id: 'c-msg', label: 'Message trop court' });
    if (okBad) errors.push({ id: 'c-ok', label: 'Consentement requis' });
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

  function submit() {
    // Prototype : aucun envoi réseau. Remplacer par un fetch() vers l'endpoint du formulaire.
    setBusy(true);
    timer = setTimeout(() => {
      const data = new FormData(form!);
      $('[data-name]', success!).textContent = String(data.get('nom') || '').split(' ')[0] || 'vous';
      $('[data-mail]', success!).textContent = String(data.get('mail'));
      $('[data-type]', success!).textContent = String(data.get('type') || '—') + (data.get('entreprise') ? ` — ${data.get('entreprise')}` : '');
      $('[data-budget]', success!).textContent = String(data.get('budget') || '—');
      $('[data-delai]', success!).textContent = String(data.get('delai') || '—');
      form!.hidden = true;
      success!.hidden = false;
      setBusy(false);
      success!.focus?.();
    }, 1600);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = validate();
    showErrors(errors);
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
    success.hidden = true;
    form.hidden = false;
    $<HTMLInputElement>('#c-nom').focus();
  });
}
