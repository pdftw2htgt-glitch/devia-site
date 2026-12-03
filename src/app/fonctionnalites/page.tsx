import Fonctionnalites from "../../contenu/Fonctionnalites";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/fonctionnalites", "DEVIA - Fonctionnalités", "Analyse de plans par IA, charpente en 3D, calculs Eurocode 5, métré exact, devis PDF et export IFC : tout ce que fait DEVIA.");

export default function FeaturesPage() {
  return <Fonctionnalites lang="fr" />;
}
