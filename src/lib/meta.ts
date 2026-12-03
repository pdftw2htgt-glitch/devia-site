import type { Metadata } from "next";

// Metadonnees d une page : titre, description, adresse officielle (canonical), sa jumelle
// dans l autre langue (hreflang) et l apercu de partage, tous dans la langue de la page.
// chemin = l adresse FRANCAISE de la page ("/tarifs") ; la version anglaise est "/en" + chemin.
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://devia-site.fr";

export function metaPage(lang: "fr" | "en", chemin: string, titre: string, description?: string): Metadata {
  const fr = chemin;
  const en = chemin === "/" ? "/en" : "/en" + chemin;
  const ici = lang === "en" ? en : fr;
  const desc = description ? { description: description } : {};
  return {
    title: titre,
    ...desc,
    alternates: { canonical: ici, languages: { fr: fr, en: en, "x-default": fr } },
    openGraph: {
      type: "website",
      siteName: "DEVIA",
      locale: lang === "en" ? "en_GB" : "fr_FR",
      url: SITE + (ici === "/" ? "" : ici),
      title: titre,
      ...desc,
    },
    twitter: { card: "summary_large_image", title: titre, ...desc },
  };
}
