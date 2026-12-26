"use client";

import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import Footer from "./Footer";
import BarreActionsMobile from "./BarreActionsMobile";

const ChatBot = dynamic(() => import("./ChatBot"), { ssr: false });

const HIDDEN_ON: string[] = [
  "/reparation-porte-garage-granby",
  "/mise-au-point",
  "/reparation-ressort-porte-de-garage",
  "/reparation-ouvre-porte-garage-granby",
  "/avis",
];
const HIDDEN_PREFIXES = ["/dicter", "/admin"];
/** Pas de barre d'appel du bas ici : le configurateur a son propre parcours, le coupe-froid sa propre réservation. */
const SANS_BARRE_PREFIXES = ["/configurateur-porte-de-garage", "/remplacement-coupe-froid-porte-de-garage"];

export default function ConditionalWrapper() {
  const pathname = usePathname();
  if (HIDDEN_ON.includes(pathname)) return null;
  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;
  return (
    <>
      <Footer />
      {!SANS_BARRE_PREFIXES.some((prefix) => pathname.startsWith(prefix)) && <BarreActionsMobile />}
      <ChatBot />
    </>
  );
}
