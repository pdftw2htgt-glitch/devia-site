import Solutions from "../../contenu/Solutions";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/solutions", "Solutions - DEVIA", "Charpente traditionnelle, industrielle, construction bois, extension, multi-structure : DEVIA apporte une solution de chiffrage à chaque type de projet.");

export default function SolutionsPage() {
  return <Solutions lang="fr" />;
}
