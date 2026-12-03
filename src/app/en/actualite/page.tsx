import Actualite from "../../../contenu/Actualite";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/actualite", "News - DEVIA", "What is new in DEVIA: new features, calculation improvements, 3D upgrades.");

export default function ActualitePage() {
  return <Actualite lang="en" />;
}
