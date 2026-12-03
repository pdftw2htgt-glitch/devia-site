import Aide from "../../../../contenu/Aide";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/apprentissage/aide", "Help - DEVIA learning", "DEVIA email support: 30 days included with the standard plan, priority and unlimited with maintenance.");

export default function AidePage() {
  return <Aide lang="en" />;
}
