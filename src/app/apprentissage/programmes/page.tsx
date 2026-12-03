import Programmes from "../../../contenu/Programmes";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/apprentissage/programmes", "Nos programmes - Apprentissage DEVIA", "Des vidéos en libre accès, trois parcours d'accompagnement et des sessions en visio à la demande. Vous terminez avec un devis prêt à envoyer.");

export default function ProgrammesPage() {
  return <Programmes lang="fr" />;
}
