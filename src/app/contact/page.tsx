import Contact from "../../contenu/Contact";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("fr", "/contact", "DEVIA - Contact", "Une question sur DEVIA ou une démonstration sur vos chantiers : écrivez à contact@devia-site.fr.");

export default function ContactPage() {
  return <Contact lang="fr" />;
}
