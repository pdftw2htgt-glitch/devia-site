import Cgu from "../../../contenu/Cgu";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/cgu", "Terms of Use - DEVIA", "Rules for using DEVIA: account, licence key, artificial intelligence, confidentiality of your drawings.");

export default function CguPageEn() {
  return <Cgu lang="en" />;
}
