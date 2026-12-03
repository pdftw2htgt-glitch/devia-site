import APropos from "../../contenu/APropos";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/a-propos", "DEVIA - À propos", "DEVIA est né d'un constat simple : les entreprises de charpente sont submergées de petits devis qui ont peu de chances d'aboutir.");

export default function AboutPage() {
  return <APropos lang="fr" />;
}
