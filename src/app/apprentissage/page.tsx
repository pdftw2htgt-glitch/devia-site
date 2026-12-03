import Apprentissage from "../../contenu/Apprentissage";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/apprentissage", "Apprentissage - DEVIA", "Formation DEVIA, programmes d'accompagnement et aide : maîtrisez le logiciel de devis charpente en quelques minutes.");

export default function ApprentissagePage() {
  return <Apprentissage lang="fr" />;
}
