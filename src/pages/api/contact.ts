import type { APIRoute } from 'astro';
import { CONTACT_LIMITS } from '../../config/contact';
import { allowRequest } from '../../utils/rate-limit';
import { fr } from '../../i18n/ui/fr';
import { validateContact, type ContactPayload } from '../../utils/contact-validation';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const oneLine = (s: unknown) => String(s ?? '').replace(/[\r\n\u2028\u2029]+/g, ' ').trim();

function toPayload(raw: any): ContactPayload {
  return {
    nom: String(raw?.nom ?? ''),
    mail: String(raw?.mail ?? ''),
    entreprise: String(raw?.entreprise ?? ''),
    type: String(raw?.type ?? ''),
    budget: String(raw?.budget ?? ''),
    delai: String(raw?.delai ?? ''),
    message: String(raw?.message ?? ''),
    consentement: raw?.consentement === true,
    website: String(raw?.website ?? ''),
    elapsedMs: Number(raw?.elapsedMs) || 0,
    lang: raw?.lang === 'en' || raw?.lang === 'es' ? raw.lang : 'fr',
  };
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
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

  // Taille du corps : en-tête d'abord, puis longueur réelle.
  const declared = Number(request.headers.get('content-length'));
  if (declared > CONTACT_LIMITS.maxBodyBytes) return json({ ok: false, error: 'too_large' }, 413);
  const body = await request.text();
  if (new TextEncoder().encode(body).length > CONTACT_LIMITS.maxBodyBytes) return json({ ok: false, error: 'too_large' }, 413);

  let raw: unknown;
  try {
    raw = JSON.parse(body);
  } catch {
    return json({ ok: false, errors: { message: 'Requête invalide' } }, 400);
  }
  const p = toPayload(raw);

  // Bot probable (honeypot rempli ou envoi trop rapide) : on répond OK sans rien envoyer.
  if (p.website.trim() !== '' || p.elapsedMs < CONTACT_LIMITS.minElapsedMs) return json({ ok: true });

  const errors = validateContact(p);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400);

  // Derrière Nginx Proxy Manager : première adresse de X-Forwarded-For.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress || 'unknown';
  if (!allowRequest(ip, CONTACT_LIMITS.perIpPerHour)) return json({ ok: false, error: 'rate_limited' }, 429);

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, RESEND_API_URL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return json({ ok: false, error: 'unavailable' }, 500);

  // Le courriel reçu par Daniel est toujours en français ; le client envoie des identifiants.
  const label = (group: 'type' | 'budget' | 'delay', id?: string) => (id ? (fr.options[group] as Record<string, string>)[id] : '') || '—';
  const text = [
    `Langue : ${p.lang}`,
    `Nom : ${oneLine(p.nom)}`,
    `Courriel : ${oneLine(p.mail)}`,
    `Entreprise : ${oneLine(p.entreprise) || '—'}`,
    `Type de projet : ${label('type', p.type)}`,
    `Budget : ${label('budget', p.budget)}`,
    `Délai : ${label('delay', p.delai)}`,
    '',
    p.message.trim(),
  ].join('\n');

  try {
    const res = await fetch(RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: oneLine(p.mail),
        subject: `Nouveau message — ${p.type ? label('type', p.type) : 'Autre'} — ${oneLine(p.nom) || 'Anonyme'}`,
        text,
      }),
    });
    if (!res.ok) return json({ ok: false, error: 'unavailable' }, 502);
  } catch {
    return json({ ok: false, error: 'unavailable' }, 502);
  }
  return json({ ok: true });
};
