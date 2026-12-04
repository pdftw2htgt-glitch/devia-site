import { NextResponse } from "next/server";
import { supabaseService, stripeServeur, compteDeLaRequete, licenceDuCompte } from "@/lib/compteServeur";
import { offresMiseANiveau } from "@/lib/miseANiveau";

export const runtime = "nodejs";

// Mise a niveau payante (Mathis, 04/12), depuis Mon compte. Il faut un compte connecte, avec
// une licence SANS maintenance (avec la maintenance, les versions arrivent d elles-memes). Le
// navigateur n envoie que la version voulue : le prix est fixe ICI, d apres la grille de
// src/lib/miseANiveau.ts. Le webhook Stripe pose ensuite la version sur la licence.
export async function POST(req: Request) {
  let prefixe = "";
  let voulue = "";
  try {
    const corps = await req.json();
    if (corps && corps.lang === "en") prefixe = "/en";
    if (corps && typeof corps.version === "string") voulue = corps.version.slice(0, 20);
  } catch {
    prefixe = "";
  }
  const en = prefixe === "/en";

  const sb = supabaseService();
  const stripe = stripeServeur();
  if (sb === null || stripe === null) {
    return NextResponse.json({ error: "Stripe ou Supabase n est pas configure (.env.local)" }, { status: 500 });
  }
  const compte = await compteDeLaRequete(req, sb);
  if (compte === null) {
    return NextResponse.json({ error: en ? "Sign in to your DEVIA account first." : "Connectez-vous d'abord à votre compte DEVIA." }, { status: 401 });
  }
  const licence = await licenceDuCompte(sb, compte.id);
  if (licence === null) {
    return NextResponse.json({ error: en ? "This account has no DEVIA licence yet." : "Ce compte n'a pas encore de licence DEVIA." }, { status: 409 });
  }
  if (licence.subscription_status === "active" || licence.subscription_status === "past_due") {
    return NextResponse.json({ error: en ? "Your maintenance is active: new versions already reach you." : "Votre maintenance est active : les nouvelles versions vous arrivent déjà." }, { status: 409 });
  }
  const lues = await sb.from("app_versions").select("version");
  if (lues.error || lues.data === null) {
    console.error("[DEVIA] mise a niveau : versions illisibles", lues.error ? lues.error.message : "");
    return NextResponse.json({ error: en ? "Versions could not be read. Please try again." : "Impossible de lire les versions. Réessayez." }, { status: 500 });
  }
  const offres = offresMiseANiveau(lues.data.map((l) => String(l.version)), String(licence.max_version || ""));
  const offre = offres.find((o) => o.version === voulue);
  if (offre === undefined) {
    return NextResponse.json({ error: en ? "This version is not offered as an upgrade for your licence." : "Cette version n'est pas proposée en mise à niveau pour votre licence." }, { status: 409 });
  }

  const origine = new URL(req.url).origin;
  const libelleImmat = en ? "Company registration no. (SIRET in France)" : "SIRET (ou n° d'immatriculation hors de France)";
  const avisPro = en
    ? "One-off payment; the version you buy is yours to keep. Terms of sale: " + origine + "/en/cgv"
    : "Paiement unique ; la version achetée vous reste acquise. Conditions générales de vente : " + origine + "/cgv";
  const nom = (en ? "DEVIA upgrade to version " : "Mise à niveau DEVIA vers la version ") + offre.version;
  const metaDonnees = { type: "mise_a_niveau", version: offre.version, prix_eur: String(offre.prix), user_id: compte.id, licence_id: licence.id };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price_data: { currency: "eur", unit_amount: offre.prix * 100, product_data: { name: nom } }, quantity: 1 }],
      client_reference_id: compte.id,
      ...(licence.stripe_customer_id ? { customer: licence.stripe_customer_id } : { customer_email: compte.email || undefined }),
      metadata: metaDonnees,
      allow_promotion_codes: true,
      name_collection: { business: { enabled: true, optional: false } },
      billing_address_collection: "required",
      custom_fields: [{
        key: "siret",
        label: { type: "custom", custom: libelleImmat },
        type: "text",
        text: { minimum_length: 9, maximum_length: 30 },
      }],
      custom_text: { submit: { message: avisPro } },
      success_url: origine + prefixe + "/compte?mise_a_niveau=ok",
      cancel_url: origine + prefixe + "/compte",
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "erreur inconnue";
    console.error("[DEVIA] mise a niveau :", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
