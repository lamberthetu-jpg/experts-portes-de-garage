"use client";

import { useBookingModal } from "@/context/BookingModalContext";
import { PHONE_HREF } from "@/lib/config";

/**
 * Barre collée en bas de l'écran, au cell seulement : appeler ou planifier,
 * au pouce, sur toutes les pages publiques (components/ConditionalWrapper.tsx).
 *
 * Le lien d'appel utilise PHONE_HREF : NumeroSuivi le remplace tout seul par
 * la ligne des annonces pour un visiteur venu de Google Ads.
 * Une page qui a déjà sa barre d'appel (data-barre-page) cache celle-ci :
 * voir la fin de app/globals.css.
 */
export default function BarreActionsMobile() {
  const { openModal } = useBookingModal();
  return (
    <>
      {/* Réserve la place de la barre pour que le bas du pied de page reste lisible */}
      <div className="epg-barre-bas h-16 lg:hidden" aria-hidden="true" />
      <div className="epg-barre-bas fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl gap-2 px-3 pt-2 pb-[max(env(safe-area-inset-bottom),8px)]">
          <a
            href={PHONE_HREF}
            data-cta="barre_bas"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand text-base font-bold text-white transition-colors active:bg-brand-dark"
          >
            <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Appeler
          </a>
          <button
            type="button"
            onClick={openModal}
            data-cta="barre_bas_planifier"
            className="flex h-12 flex-[1.4] cursor-pointer items-center justify-center rounded-xl border-2 border-[#1a1a1a] bg-white text-base font-bold text-[#1a1a1a] transition-colors active:bg-gray-100"
          >
            Planifier une visite
          </button>
        </div>
      </div>
    </>
  );
}
