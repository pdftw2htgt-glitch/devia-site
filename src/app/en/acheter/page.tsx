import Acheter from "../../../contenu/Acheter";
import { metaPage } from "@/lib/meta";

export const metadata = { ...metaPage("en", "/acheter", "Buy DEVIA"), robots: { index: false, follow: false } };

export default function AcheterPage() {
  return <Acheter lang="en" />;
}
