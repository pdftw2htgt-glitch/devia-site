import Confidentialite from "../../../contenu/Confidentialite";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/confidentialite", "Privacy Policy - DEVIA", "The data DEVIA processes, why, for how long, and how to exercise your rights.");

export default function ConfidentialitePageEn() {
  return <Confidentialite lang="en" />;
}
