// Options (par identifiant stable) et limites du formulaire de contact, partagées client / serveur.
// Les libellés vivent dans les dictionnaires (src/i18n/ui) ; le serveur écrit le courriel en français.
export const CONTACT_TYPE_IDS = ['identity', 'rebrand', 'graphic', 'art-direction', 'ux-ui', 'other'] as const;
export const CONTACT_BUDGET_IDS = ['lt-15k', '15-30k', '30-60k', 'gt-60k', 'tbd'] as const;
export const CONTACT_DELAY_IDS = ['3-months', 'spring-2027', 'summer-2027-plus', 'flexible'] as const;
export const CONTACT_LIMITS = {
  messageMin: 20,
  messageMax: 1000,
  minElapsedMs: 3000,
  maxBodyBytes: 10_000,
  perIpPerHour: 5,
} as const;
