import { RBQ_TEXTE, RBQ_REGISTRE_URL } from "@/lib/config";

/**
 * Petit badge « Licence RBQ 5xxx-xxxx-xx », place sous les boutons d'appel
 * d'urgence : c'est la ou le client hesite a appeler un inconnu.
 *
 * Il ne s'affiche pas tant que `RBQ` est vide dans `lib/config.ts`.
 * Il ouvre le registre officiel de la RBQ, ou le client peut verifier.
 * `ton` : « sombre » sur un fond foncé (hero), « clair » sur fond blanc.
 */
export default function LicenceRbq({
  ton = "sombre",
  className = "",
}: {
  ton?: "sombre" | "clair";
  className?: string;
}) {
  if (!RBQ_TEXTE || !RBQ_REGISTRE_URL) return null;
  const couleurs =
    ton === "sombre"
      ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white"
      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:text-gray-900";
  return (
    <a
      href={RBQ_REGISTRE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Vérifier au registre officiel de la Régie du bâtiment du Québec"
      data-cta="licence_rbq"
      className={`inline-flex transition-colors items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold ${couleurs} ${className}`}
    >
      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
      {RBQ_TEXTE}
    </a>
  );
}
