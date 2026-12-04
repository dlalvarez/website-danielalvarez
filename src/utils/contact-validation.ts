import { CONTACT_BUDGET_IDS, CONTACT_DELAY_IDS, CONTACT_LIMITS, CONTACT_TYPE_IDS } from '../config/contact';
import type { LocaleCode } from '../types';

export interface ContactPayload {
  nom: string;
  mail: string;
  entreprise?: string;
  type: string; // '' ou un id de CONTACT_TYPE_IDS
  budget?: string; // '' ou un id de CONTACT_BUDGET_IDS
  delai?: string; // '' ou un id de CONTACT_DELAY_IDS
  message: string;
  consentement: boolean;
  website: string; // honeypot : doit arriver vide
  elapsedMs: number; // temps entre le chargement du formulaire et l'envoi
  lang: LocaleCode;
}

/** Codes d'erreur (le texte affiché vient du dictionnaire de la langue du visiteur). */
export type ContactErrors = Partial<Record<'mail' | 'message' | 'consentement' | 'type', string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

/** Sans dépendances : utilisée dans le navigateur et sur le serveur. */
export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const mail = String(p.mail ?? '').trim();
  if (!mail) errors.mail = 'required';
  else if (!EMAIL_RE.test(mail)) errors.mail = 'incomplete';
  if (String(p.message ?? '').trim().length < CONTACT_LIMITS.messageMin) errors.message = 'too_short';
  else if (String(p.message).length > CONTACT_LIMITS.messageMax) errors.message = 'too_long';
  if (p.consentement !== true) errors.consentement = 'required';
  const isId = (ids: readonly string[], v?: string) => !v || ids.includes(v);
  if (!isId(CONTACT_TYPE_IDS, p.type) || !isId(CONTACT_BUDGET_IDS, p.budget) || !isId(CONTACT_DELAY_IDS, p.delai)) errors.type = 'invalid_option';
  return errors;
}
