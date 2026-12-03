import Tarifs from "../../contenu/Tarifs";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/tarifs", "DEVIA - Tarifs", "Achetez DEVIA une fois : licence à vie, IA comprise. L'abonnement maintenance est optionnel.");

export default function PricingPage() {
  return <Tarifs lang="fr" />;
}
