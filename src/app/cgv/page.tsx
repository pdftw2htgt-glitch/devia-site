import Cgv from "../../contenu/Cgv";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/cgv", "Conditions générales de vente - DEVIA", "Conditions de vente de DEVIA aux professionnels de la charpente : licence, prix, maintenance, responsabilité.");

export default function CgvPage() {
  return <Cgv lang="fr" />;
}
