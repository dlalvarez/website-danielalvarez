// Limite d'envois par IP, en mémoire (un seul conteneur ; le compteur repart à zéro au redémarrage).
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

/** Enregistre un envoi pour `key`. Renvoie false si la limite est déjà atteinte. */
export function allowRequest(key: string, max: number, now = Date.now()): boolean {
  // Purge des entrées de plus d'une heure à chaque appel, pour que la table ne grossisse pas.
  for (const [k, times] of hits) {
    const recent = times.filter((t) => now - t < WINDOW_MS);
    if (recent.length) hits.set(k, recent);
    else hits.delete(k);
  }
  const times = hits.get(key) ?? [];
  if (times.length >= max) return false;
  times.push(now);
  hits.set(key, times);
  return true;
}
