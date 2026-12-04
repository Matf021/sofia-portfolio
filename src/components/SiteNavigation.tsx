
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Renderizados", href: "/renderizados" },
  { label: "Contacto", href: "/#contacto" },
];

export default function SiteNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = pathname !== "/";

  const linkStyle = isDark
    ? "text-white/80 hover:text-white"
    : "text-[#171717]/75 hover:text-burgundy";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl ${
        isDark
          ? "border-white/10 bg-[#171515]/85 text-white"
          : "border-black/10 bg-[#EDEDED]/85 text-[#171717]"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-12"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center font-medium tracking-tight"
          aria-label="Sofía — Inicio"
        >
          <span className="relative mr-1 inline-flex h-9 w-7 items-center justify-center bg-gold text-2xl text-burgundy">
            S
          </span>
          <span className="text-xl">
            ofía<span className="text-burgundy">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/renderizados" &&
              pathname === "/renderizados";

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  active ? "text-[#C7AC60]" : linkStyle
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center border border-current/20 md:hidden"
        >
          <span className="text-xl" aria-hidden="true">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className={`border-t px-6 py-7 md:hidden ${
            isDark
              ? "border-white/10 bg-[#171515]"
              : "border-black/10 bg-[#EDEDED]"
          }`}
        >
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-lg ${linkStyle}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
