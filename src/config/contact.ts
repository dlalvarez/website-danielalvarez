// Listes d'options et limites du formulaire de contact (partagées client / serveur, SPEC 06).
export const CONTACT_TYPES = ['Identité visuelle', 'Refonte de marque', 'Design graphique', 'Direction artistique', 'UX/UI', 'Autre'] as const;
export const CONTACT_BUDGETS = ['Moins de 15 000 $', '15 000 – 30 000 $', '30 000 – 60 000 $', 'Plus de 60 000 $', 'À définir ensemble'] as const;
export const CONTACT_DELAYS = ['Dans les 3 mois', 'Printemps 2027', 'Été 2027 ou plus tard', 'Pas de date fixe'] as const;
export const CONTACT_LIMITS = {
  messageMin: 20,
  messageMax: 1000,
  minElapsedMs: 3000,
  maxBodyBytes: 10_000,
  perIpPerHour: 5,
} as const;
