import APropos from "../../../contenu/APropos";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/a-propos", "DEVIA - About", "DEVIA started from a simple observation: timber frame companies are buried under small quotes that rarely turn into work.");

export default function AboutPageEn() {
  return <APropos lang="en" />;
}
