import FormationDevia from "../../../../contenu/FormationDevia";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/apprentissage/formation-devia", "DEVIA training - Learning", "Take DEVIA in hand step by step: first quote, plan import, price catalogue, Eurocode 5 table, PDF and IFC exports.");

export default function FormationDeviaPage() {
  return <FormationDevia lang="en" />;
}
