import Aide from "../../../contenu/Aide";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/apprentissage/aide", "Aide - Apprentissage DEVIA", "Support DEVIA par e-mail : inclus 30 jours avec la formule standard, prioritaire et illimité avec la maintenance.");

export default function AidePage() {
  return <Aide lang="fr" />;
}
