import Confidentialite from "../../contenu/Confidentialite";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/confidentialite", "Politique de confidentialité - DEVIA", "Les données que DEVIA traite, pourquoi, combien de temps, et comment exercer vos droits.");

export default function ConfidentialitePage() {
  return <Confidentialite lang="fr" />;
}
