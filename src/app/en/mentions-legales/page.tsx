import MentionsLegales from "../../../contenu/MentionsLegales";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/mentions-legales", "Legal notice - DEVIA", "Publisher, host and contact details for the DEVIA website.");

export default function LegalPage() {
  return <MentionsLegales lang="en" />;
}
