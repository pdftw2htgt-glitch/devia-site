import Fonctionnalites from "../../../contenu/Fonctionnalites";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/fonctionnalites", "DEVIA - Features", "AI plan analysis, 3D roof structure, Eurocode 5 calculations, exact take-off, PDF quotes and IFC export: everything DEVIA does.");

export default function FeaturesPageEn() {
  return <Fonctionnalites lang="en" />;
}
