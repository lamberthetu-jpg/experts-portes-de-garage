"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/config";

const serviceLinks = [
  { href: "/reparation-urgente-de-porte-de-garage", label: "Réparation urgente 24/7" },
  { href: "/installation-de-nouvelle-porte-de-garage", label: "Nouvelle installation" },
  { href: "/reparation-ouvre-porte-de-garage", label: "Ouvre-porte de garage" },
  { href: "/remplacement-coupe-froid-porte-de-garage", label: "Remplacement de coupe-froid" },
];

const mainNavLinks = [
  { href: "/blog", label: "Blogue" },
  { href: "/a-propos", label: "À propos" },
  { href: "/carriere", label: "Carrières" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isServiceActive = serviceLinks.some((s) => s.href === pathname);
  const { openModal } = useBookingModal();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Barre d'urgence : visible au cell aussi, c'est là qu'arrivent les urgences */}
      <div className="bg-brand text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3 text-xs font-medium">
          <span className="lg:hidden whitespace-nowrap">Urgence 24/7 · Granby &amp; environs</span>
          <span className="hidden lg:inline">Service d&apos;urgence 24/7 : Granby &amp; régions</span>
          <a href={PHONE_HREF} data-cta="barre_urgence" className="hover:underline font-bold whitespace-nowrap">
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-28 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          {/* Au cell : le logo détouré, sans marges, pour rester lisible dans 64 px */}
          <Image
            src="/images/logo-experts-detoure.png"
            alt="Experts Portes de Garage"
            width={448}
            height={152}
            className="h-11 w-auto lg:hidden"
            loading="eager"
          />
          <Image
            src="/images/logo_experts.png"
            alt="Experts Portes de Garage"
            width={320}
            height={100}
            className="hidden lg:block h-24 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {/* Services dropdown */}
          <div className="relative group">
            <button
              className={`text-sm font-semibold flex items-center gap-1 transition-colors ${
                isServiceActive ? "text-brand" : "text-gray-700 hover:text-brand"
              }`}
            >
              Services
              <svg className="w-4 h-4 mt-0.5 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown panel */}
            <div className="absolute left-0 top-full pt-2 hidden group-hover:block">
              <div className="bg-white border border-gray-100 shadow-xl rounded-xl p-3 w-80">
                <div className="grid grid-cols-1 gap-0.5 mb-2">
                  {serviceLinks.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      className={`text-sm px-3 py-2 rounded-lg transition-colors ${
                        pathname === href
                          ? "bg-brand/10 text-brand font-semibold"
                          : "text-gray-700 hover:bg-brand/5 hover:text-brand"
                      }`}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main nav links */}
          {mainNavLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-semibold transition-colors ${
                pathname === href ? "text-brand" : "text-gray-700 hover:text-brand"
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Planifier CTA */}
          <button
            type="button"
            onClick={openModal}
            className="text-sm font-bold bg-brand text-white px-5 py-2.5 rounded-lg hover:bg-brand-dark transition-colors shadow-sm"
          >
            Planifier une visite
          </button>
        </nav>

        {/* Phone + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            data-cta="entete"
            className="inline-flex lg:hidden items-center gap-2 h-11 bg-brand text-white text-sm font-bold px-4 rounded-lg hover:bg-brand-dark transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Appeler
          </a>
          <button
            className="lg:hidden h-11 w-11 flex items-center justify-center text-brand"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-1 shadow-lg">
          {/* Services section */}
          <button
            onClick={() => setMobileServicesOpen((o) => !o)}
            className="flex items-center justify-between w-full text-gray-700 font-semibold text-sm py-2.5 px-3 rounded-lg hover:bg-gray-50"
          >
            <span className={isServiceActive ? "text-brand" : ""}>Services</span>
            <svg
              className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {mobileServicesOpen && (
            <div className="pl-3 flex flex-col gap-0.5 mb-1">
              {serviceLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm py-2 px-3 rounded-lg transition-colors ${
                    pathname === href ? "text-brand font-semibold bg-brand/10" : "text-gray-600 hover:text-brand hover:bg-brand/5"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          )}

          {mainNavLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors ${
                pathname === href ? "text-brand bg-brand/10" : "text-gray-700 hover:text-brand hover:bg-gray-50"
              }`}
            >
              {label}
            </Link>
          ))}

          <div className="flex flex-col gap-2.5 mt-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => { setMobileOpen(false); openModal(); }}
              className="bg-brand text-white text-sm font-bold px-5 py-3 rounded-lg text-center hover:bg-brand-dark transition-colors"
            >
              Planifier une visite
            </button>
            <a
              href={PHONE_HREF}
              data-cta="menu_mobile"
              className="border-2 border-brand text-brand text-sm font-bold px-5 py-3 rounded-lg text-center hover:bg-brand hover:text-white transition-colors"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
