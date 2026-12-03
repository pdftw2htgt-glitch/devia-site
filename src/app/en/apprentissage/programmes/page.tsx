import Programmes from "../../../../contenu/Programmes";
import { metaPage } from "@/lib/meta";

export const metadata = metaPage("en", "/apprentissage/programmes", "Our programmes - DEVIA learning", "Free videos, three coaching paths and video sessions on request. You finish with a quote ready to send.");

export default function ProgrammesPage() {
  return <Programmes lang="en" />;
}
