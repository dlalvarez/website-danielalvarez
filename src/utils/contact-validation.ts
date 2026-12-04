import { CONTACT_LIMITS, CONTACT_TYPES } from '../config/contact';

export interface ContactPayload {
  nom: string;
  mail: string;
  entreprise?: string;
  type: string; // '' ou une valeur de CONTACT_TYPES
  budget?: string; // '' ou une valeur de CONTACT_BUDGETS
  delai?: string; // '' ou une valeur de CONTACT_DELAYS
  message: string;
  consentement: boolean;
  website: string; // honeypot : doit arriver vide
  elapsedMs: number; // temps entre le chargement du formulaire et l'envoi
}

export type ContactErrors = Partial<Record<'mail' | 'message' | 'consentement' | 'type', string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

/** Sans dépendances : utilisée dans le navigateur et sur le serveur. */
export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const mail = String(p.mail ?? '').trim();
  if (!mail) errors.mail = 'Courriel requis';
  else if (!EMAIL_RE.test(mail)) errors.mail = 'Courriel incomplet';
  if (String(p.message ?? '').trim().length < CONTACT_LIMITS.messageMin) errors.message = 'Message trop court';
  else if (String(p.message).length > CONTACT_LIMITS.messageMax) errors.message = 'Message trop long';
  if (p.consentement !== true) errors.consentement = 'Consentement requis';
  if (p.type && !(CONTACT_TYPES as readonly string[]).includes(p.type)) errors.type = 'Type de projet invalide';
  return errors;
}
