import Accueil from "../contenu/Accueil";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/", "DEVIA - Logiciel professionnel de devis charpente", "Générez vos devis charpente en quelques minutes grâce à l'IA. Visualisation 3D, calculs Eurocode 5, export PDF. L'alternative moderne aux logiciels traditionnels.");

export default function HomePage() {
  return <Accueil lang="fr" />;
}
