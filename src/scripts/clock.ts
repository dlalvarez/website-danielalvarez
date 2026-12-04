const TZ = 'America/Toronto';

function tick() {
  let text: string;
  try {
    text = new Intl.DateTimeFormat(document.documentElement.lang === 'es' ? 'es-419' : document.documentElement.lang === 'en' ? 'en-CA' : 'fr-CA', {
      timeZone: TZ,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return;
  }
  document.querySelectorAll<HTMLElement>('[data-clock]').forEach((el) => {
    el.textContent = text;
  });
}

export function initClock() {
  tick();
  setInterval(tick, 15000);
}
