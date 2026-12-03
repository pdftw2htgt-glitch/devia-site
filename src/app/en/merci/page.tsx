import Merci from "../../../contenu/Merci";
import { metaPage } from "@/lib/meta";

export const metadata = { ...metaPage("en", "/merci", "Thank you - DEVIA"), robots: { index: false, follow: false } };

export default function MerciPage() {
  return <Merci lang="en" />;
}
