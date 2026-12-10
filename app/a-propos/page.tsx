import type { Metadata } from "next";
import AProposPageContent from "@/components/AProposPageContent";

export const metadata: Metadata = {
  title: "À propos | Experts Portes de Garage, Granby",
  description: "Une petite équipe locale de Granby : deux techniciens, licence RBQ. Réparation de portes de garage résidentielles dans un rayon de 45 km.",
  openGraph: {
    title: "À propos | Experts Portes de Garage, Granby",
    description: "Une petite équipe locale de Granby : deux techniciens, le prix avant de commencer, seulement du résidentiel.",
    url: "/a-propos",
  },
};

export default function AProposPage() {
  return <AProposPageContent />;
}
