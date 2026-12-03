import Link from "next/link";

// Page introuvable, en francais et en anglais (la meme page sert aux deux langues).
export const metadata = { title: "Page introuvable - DEVIA", robots: { index: false, follow: false } };

export default function PageIntrouvable() {
  return (
    <section className="py-32">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="text-6xl font-bold text-amber-500 mb-6">404</div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">Page introuvable</h1>
        <p className="text-slate-600 mb-1">Cette adresse ne mène à aucune page du site DEVIA.</p>
        <p className="text-slate-500 text-sm mb-10" lang="en">Page not found: this address does not lead to any page of the DEVIA website.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="inline-flex items-center justify-center bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
            Retour à l&apos;accueil
          </Link>
          <Link href="/en" lang="en" className="inline-flex items-center justify-center border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors">
            English home page
          </Link>
        </div>
      </div>
    </section>
  );
}
