import Actualite from "../../contenu/Actualite";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/actualite", "Actualité - DEVIA", "Les nouveautés du logiciel DEVIA : nouvelles fonctionnalités, améliorations de calcul, évolutions de la 3D.");

export default function ActualitePage() {
  return <Actualite lang="fr" />;
}
