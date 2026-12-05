import { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, RESEND_API_URL } from 'astro:env/server';

// Envoi via l'API REST de Resend (https://resend.com/docs/api-reference/emails/send-email), partagé par
// /api/contact et /api/bientot. Variables lues à l'exécution via astro:env (schéma dans astro.config.mjs) :
// .env en local, variables d'environnement sur Vercel ou dans le conteneur.

export type MailResult = 'sent' | 'unconfigured' | 'failed';

export interface Mail {
  subject: string;
  text: string;
  replyTo?: string;
}

export const mailConfigured = () => Boolean(RESEND_API_KEY && CONTACT_FROM && CONTACT_TO);

export async function sendMail({ subject, text, replyTo }: Mail): Promise<MailResult> {
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return 'unconfigured';
  try {
    const res = await fetch(RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        // Resend refuse (403) toute requête sans User-Agent.
        'User-Agent': 'portfolio-site/1.0',
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO.split(',').map((s) => s.trim()).filter(Boolean),
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      // Journal serveur seulement (logs Vercel) : le visiteur ne voit jamais le détail.
      console.error(`[resend] ${res.status} ${(await res.text()).slice(0, 300)}`);
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error('[resend] request failed:', err instanceof Error ? err.message : err);
    return 'failed';
  }
}
