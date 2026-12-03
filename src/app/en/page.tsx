import Accueil from "../../contenu/Accueil";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/", "DEVIA - AI-priced timber frame quotes", "A customer email, a few clicks: DEVIA hands you a costed quote with its roof structure in 3D, ready to send.");

export default function HomePageEn() {
  return <Accueil lang="en" />;
}
