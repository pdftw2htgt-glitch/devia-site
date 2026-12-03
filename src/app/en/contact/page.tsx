import Contact from "../../../contenu/Contact";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/contact", "DEVIA - Contact", "A question about DEVIA or a demo on your own projects: write to contact@devia-site.fr.");

export default function ContactPageEn() {
  return <Contact lang="en" />;
}
