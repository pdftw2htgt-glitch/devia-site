import MentionsLegales from "../../contenu/MentionsLegales";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/mentions-legales", "Mentions légales - DEVIA", "Éditeur, hébergeur et contact du site DEVIA.");

export default function LegalPage() {
  return <MentionsLegales lang="fr" />;
}
