import type { APIRoute } from 'astro';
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
  };
}

export const POST: APIRoute = async ({ request }) => {
  let raw: unknown;
  try {
    raw = JSON.parse(await request.text());
  } catch {
    return json({ ok: false, errors: { message: 'Requête invalide' } }, 400);
  }
  const p = toPayload(raw);

  const errors = validateContact(p);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400);

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, RESEND_API_URL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return json({ ok: false, error: 'unavailable' }, 500);

  const text = [
    `Nom : ${oneLine(p.nom)}`,
    `Courriel : ${oneLine(p.mail)}`,
    `Entreprise : ${oneLine(p.entreprise) || '—'}`,
    `Type de projet : ${p.type || '—'}`,
    `Budget : ${p.budget || '—'}`,
    `Délai : ${p.delai || '—'}`,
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
        subject: `Nouveau message — ${oneLine(p.type) || 'Autre'} — ${oneLine(p.nom) || 'Anonyme'}`,
        text,
      }),
    });
    if (!res.ok) return json({ ok: false, error: 'unavailable' }, 502);
  } catch {
    return json({ ok: false, error: 'unavailable' }, 502);
  }
  return json({ ok: true });
};
