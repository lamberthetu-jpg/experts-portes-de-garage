import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["googleapis", "google-auth-library", "@anthropic-ai/sdk"],
  // Pages de villes hors de la zone de 45 km autour de Granby, retirées le
  // 29 sept. 2026 : elles brouillaient la zone de service aux yeux de Google.
  async redirects() {
    return [
      "sherbrooke",
      "longueuil",
      "brossard",
      "sainte-julie",
      "chateauguay",
      "sorel-tracy",
      // 10 déc. 2026 : aussi hors des 45 km.
      "saint-jean-sur-richelieu",
      "beloeil",
      // 10 déc. 2026 (lot 2) : Magog, 55 km par la route, 48 km à vol d'oiseau.
      "magog",
    ]
      .map((ville) => ({
        source: `/portes-de-garage-${ville}`,
        destination: "/",
        permanent: true,
      }))
      .concat(
        // 10 déc. 2026 (lot 2) : villages dans la zone, mais sans aucune job faite.
        // Leurs pages ne différaient que par le nom : Google les voit comme du
        // remplissage. On les remettra le jour où on aura une vraie job à raconter.
        [
          "ange-gardien",
          "saint-dominique",
          "brigham",
          "east-farnham",
          "lawrenceville",
          "saint-joachim-de-shefford",
          "saint-valerien-de-milton",
          "stukely-sud",
          "upton",
          "warden",
        ].map((ville) => ({
          source: `/portes-de-garage-${ville}`,
          destination: "/reparation-porte-garage-granby",
          permanent: true,
        })),
      )
      .concat([
        // Deux pages Granby se faisaient concurrence sur Google (19 nov. 2026) :
        // on garde la page d'atterrissage, plus complète.
        {
          source: "/portes-de-garage-granby",
          destination: "/reparation-porte-garage-granby",
          permanent: true,
        },
        // Code QR des autocollants (oct. 2026). Temporaire exprès : on peut
        // changer la destination ici sans réimprimer les autocollants.
        {
          source: "/qr",
          // Hiver 2026 : l'offre de mise au point. Au printemps, remettre "/".
          destination: "/mise-au-point?utm_source=autocollant&utm_medium=qr",
          permanent: false,
        },
        // Liens envoyés aux clients par Vitryne (oct. 2026) : le texto montre
        // expertsportesdegarage.ca, la page elle-même vit sur vitryne.ca.
        // f = facture, e = soumission, p = portail client.
        ...["f", "e", "p"].map((type) => ({
          source: `/${type}/:token`,
          destination: `https://vitryne.ca/${type}/:token`,
          permanent: false,
        })),
      ]);
  },
};

export default nextConfig;
