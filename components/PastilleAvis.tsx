import { LANDING } from "@/lib/landing-granby";

/**
 * Pastille « 5,0 ★★★★★ · 41 avis Google », à côté de la licence RBQ.
 * La note et le nombre sont calculés à partir des vrais avis de
 * lib/landing-granby.ts, comme dans AvisGoogle : rien à tenir à jour ici.
 * Elle mène à la section des avis (#avis) de la même page.
 */
export default function PastilleAvis({ className = "" }: { className?: string }) {
  const avis = LANDING.avis;
  if (avis.length === 0) return null;
  const moyenne = avis.reduce((t, a) => t + a.etoiles, 0) / avis.length;
  const note = moyenne.toFixed(1).replace(".", ",");
  const pleines = Math.round(moyenne);

  return (
    <a
      href="#avis"
      data-cta="pastille_avis"
      aria-label={`${note} sur 5, ${avis.length} avis Google. Voir les avis.`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-300 hover:text-gray-900 ${className}`}
    >
      <span className="font-bold text-gray-900">{note}</span>
      <span className="flex items-center gap-px" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} className={`h-3.5 w-3.5 ${i < pleines ? "text-[#F5B400]" : "text-gray-200"}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1.6l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.88l-5.2 2.74.99-5.8-4.21-4.1 5.82-.85L10 1.6z" />
          </svg>
        ))}
      </span>
      <span>· {avis.length} avis Google</span>
    </a>
  );
}
