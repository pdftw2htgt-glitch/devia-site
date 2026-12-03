import FormationDevia from "../../../contenu/FormationDevia";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/apprentissage/formation-devia", "Formation DEVIA - Apprentissage", "Prenez DEVIA en main pas à pas : premier devis, import de plans, catalogue de prix, tableau Eurocode 5, exports PDF et IFC.");

export default function FormationDeviaPage() {
  return <FormationDevia lang="fr" />;
}
