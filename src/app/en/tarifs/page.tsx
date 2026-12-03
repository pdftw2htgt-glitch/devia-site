import Tarifs from "../../../contenu/Tarifs";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/tarifs", "DEVIA - Pricing", "Buy DEVIA once: lifetime licence, AI included. The maintenance subscription is optional.");

export default function PricingPageEn() {
  return <Tarifs lang="en" />;
}
