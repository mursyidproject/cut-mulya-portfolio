"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Karya", href: "#karya" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/45 bg-white/20 shadow-[0_8px_28px_rgba(15,23,42,0.03)] backdrop-blur-md backdrop-saturate-150"
          : "border-b border-[#F1E8EA]/50 bg-[#FAFAFA]/45 backdrop-blur-sm"
      }`}
    >
      {/* Garis aksen rose + emas tipis di bagian paling atas */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#BE185D] via-[#F59E0B] to-[#FEF3C7]"
      />

      {/* Kilau kaca sangat tipis agar konten di belakang tetap tembus */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-[2px] h-full bg-gradient-to-r from-[#FFF1F2]/15 via-white/10 to-[#FEF3C7]/18 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-35"
        }`}
      />

      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#atas"
          className="text-sm font-semibold tracking-tight text-[#1E293B] transition-colors hover:text-[#BE185D]"
        >
          {PROFILE.shortName}
          <span className="text-[#D97706]">.</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 text-sm font-medium text-[#334155] transition-all duration-200 hover:bg-white/40 hover:text-[#BE185D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/50 bg-white/35 text-[#1E293B] backdrop-blur-md transition-colors hover:border-[#F59E0B]/60 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="border-t border-white/45 bg-white/35 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm font-medium text-[#1E293B] transition-colors hover:text-[#BE185D]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}