/**
 * Filtre anti-robot des formulaires publics, appliqué côté serveur.
 * Le site envoie deux champs invisibles pour le visiteur :
 *  - `fax`       : champ piège, toujours vide pour un humain ;
 *  - `elapsedMs` : temps passé sur le formulaire.
 * Ils sont facultatifs, pour ne pas bloquer une version du site qui ne les envoie pas encore.
 * Complète la limite de débit par IP posée dans src/proxy.ts.
 */
const MIN_ELAPSED_MS = 1500;
const MAX_LINKS = 3;
const MAX_TEXT = 5000;
const MAX_SHORT = 200;

export const SPAM_MESSAGE =
  'Envoi refusé par le filtre anti-spam. Patiente quelques secondes, retire les liens superflus et réessaie.';

export function findSpamReason(
  body: Record<string, unknown> | null | undefined,
  fields: { short?: string[]; text?: string[] } = {}
): string | null {
  if (!body || typeof body !== 'object') return 'corps invalide';
  if (typeof body.fax === 'string' && body.fax.trim() !== '') return 'champ piège rempli';
  if (typeof body.elapsedMs === 'number' && body.elapsedMs < MIN_ELAPSED_MS) return 'envoi trop rapide';

  for (const key of fields.short ?? []) {
    const value = body[key];
    if (value == null) continue;
    if (typeof value !== 'string' || value.length > MAX_SHORT) return `champ ${key} invalide`;
    if (/https?:\/\//i.test(value)) return `lien dans le champ ${key}`;
  }
  for (const key of fields.text ?? []) {
    const value = body[key];
    if (value == null) continue;
    if (typeof value !== 'string' || value.length > MAX_TEXT) return `champ ${key} invalide`;
    if ((value.match(/https?:\/\//gi) ?? []).length > MAX_LINKS) return `trop de liens dans ${key}`;
  }
  return null;
}
