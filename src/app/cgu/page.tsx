import Cgu from "../../contenu/Cgu";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/cgu", "Conditions générales d'utilisation - DEVIA", "Règles d'utilisation de DEVIA : compte, clé de licence, intelligence artificielle, confidentialité des plans.");

export default function CguPage() {
  return <Cgu lang="fr" />;
}
