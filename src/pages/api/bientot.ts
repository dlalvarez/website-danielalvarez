import type { APIRoute } from 'astro';
import { SITE_MODE } from 'astro:env/server';
import { allowRequest } from '../../utils/rate-limit';

// « Me prévenir » de la page d'attente (modes construction et maintenance, docs/mode-construction.md) : envoie à Daniel, via Resend,
// le courriel laissé par le visiteur. Mêmes variables que /api/contact : RESEND_API_KEY, CONTACT_FROM, CONTACT_TO.
export const prerender = false;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/; // même regex que le tableau de design
const HOME: Record<string, string> = { fr: '/', en: '/en', es: '/es' };
const MAX_BODY = 2048;
const PER_IP_PER_HOUR = 5;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (SITE_MODE === 'production') return new Response(null, { status: 404 });
  const maintenance = SITE_MODE === 'maintenance';
  const native = (request.headers.get('content-type') || '').startsWith('application/x-www-form-urlencoded');

  // Origin, s'il est présent, doit correspondre à l'hôte de la requête.
  const origin = request.headers.get('origin');
  if (origin) {
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (!host || originHost !== host) return json({ ok: false, error: 'forbidden' }, 403);
  }

  if (Number(request.headers.get('content-length')) > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);
  const body = await request.text();
  if (body.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);

  let data: Record<string, unknown>;
  try {
    data = native ? Object.fromEntries(new URLSearchParams(body)) : JSON.parse(body);
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }
  const email = String(data?.email ?? '').trim();
  const lang = data?.lang === 'en' || data?.lang === 'es' ? data.lang : 'fr';
  // Sans JavaScript : retour à la page d'attente, le message de succès s'affiche via #ok (CSS :target).
  const done = () => (native ? new Response(null, { status: 303, headers: { Location: HOME[lang] + '#ok', 'Cache-Control': 'no-store' } }) : json({ ok: true }));

  if (String(data?.website ?? '') !== '') return done(); // honeypot rempli : robot probable, on répond OK sans rien envoyer
  if (!EMAIL_RE.test(email) || email.length > 254) return json({ ok: false, error: 'invalid_email' }, 400);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress || 'unknown';
  if (!allowRequest(`bientot:${ip}`, PER_IP_PER_HOUR)) return json({ ok: false, error: 'rate_limited' }, 429);

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, RESEND_API_URL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return json({ ok: false, error: 'unavailable' }, 500);

  const date = new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', dateStyle: 'long', timeStyle: 'short' }).format(new Date());
  try {
    const res = await fetch(RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        // Le courriel reçu par Daniel est toujours en français, comme pour /api/contact.
        subject: maintenance
          ? `Maintenance — ${email} veut être prévenu du retour du site`
          : `Bientôt — ${email} veut être prévenu à l’ouverture`,
        text: [
          maintenance ? 'Nouvelle inscription sur la page de maintenance (prévenir au retour du site).' : 'Nouvelle inscription sur la page d’attente (prévenir à l’ouverture).',
          '',
          `Courriel : ${email}`,
          `Langue : ${lang}`,
          `Mode : ${SITE_MODE}`,
          `Date : ${date} (Montréal)`,
          '',
          'Répondre à ce message écrit directement à cette personne.',
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return json({ ok: false, error: 'send_failed' }, 502);
  } catch {
    return json({ ok: false, error: 'send_failed' }, 502);
  }
  return done();
};
