// MISE A NIVEAU PAYANTE (Mathis, 04/12/2026). Une licence sans maintenance passe a une version
// plus recente en une fois, quel que soit son retard. Le prix depend du RANG de la version
// visee parmi les versions publiees : la derniere, celle d avant, puis toutes les plus anciennes.
// Meme grille en formule standard et personnalisee. Aucun secret ici : le navigateur s en sert
// pour afficher les offres, le serveur pour fixer le prix reellement facture.
export const PRIX_MISE_A_NIVEAU = [749, 549];
export const PRIX_MISE_A_NIVEAU_ANCIENNE = 349;

export type OffreMiseANiveau = { version: string; prix: number; derniere: boolean };

// "1.2.0" -> [1, 2, 0], compare nombre par nombre (1.10.0 apres 1.9.0).
export function versionNum(v: string | null | undefined): number[] {
  const morceaux = String(v || "").replace(/[^0-9.]/g, "").split(".").filter((x) => x.length > 0);
  return morceaux.length > 0 ? morceaux.map((x) => parseInt(x, 10)) : [0];
}

export function versionPlusRecente(a: string, b: string): boolean {
  const x = versionNum(a);
  const y = versionNum(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const p = i < x.length ? x[i] : -1;
    const q = i < y.length ? y[i] : -1;
    if (p > q) return true;
    if (p < q) return false;
  }
  return false;
}

// versions : toutes les versions publiees (table app_versions), dans n importe quel ordre.
// versionAcquise : celle de la licence (max_version). Rend les offres, la plus recente d abord.
export function offresMiseANiveau(versions: string[], versionAcquise: string): OffreMiseANiveau[] {
  const uniques = versions.filter((v, i) => versions.indexOf(v) === i);
  const triees = uniques.slice().sort((a, b) => (versionPlusRecente(a, b) ? -1 : (versionPlusRecente(b, a) ? 1 : 0)));
  return triees
    .map((v, rang) => ({
      version: v,
      prix: rang < PRIX_MISE_A_NIVEAU.length ? PRIX_MISE_A_NIVEAU[rang] : PRIX_MISE_A_NIVEAU_ANCIENNE,
      derniere: rang === 0,
    }))
    .filter((o) => versionPlusRecente(o.version, versionAcquise));
}
