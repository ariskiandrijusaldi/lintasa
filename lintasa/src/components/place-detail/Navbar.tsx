"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, User, X } from "lucide-react";
import { LintasaLogo } from "@/components/auth/LintasaLogo";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Jelajah Tempat", href: "/jelajah", active: true },
  { label: "Blog", href: "#tentang-tempat" },
  { label: "Ulasan", href: "#ulasan-pengunjung" },
  { label: "Tentang Kami", href: "#rekomendasi" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9EEF6] bg-white/95 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="shrink-0">
          <LintasaLogo href="/" />
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const className = [
              "text-[13.5px] font-medium transition-colors duration-150 hover:text-[#2166E8]",
              link.active ? "font-semibold text-[#2166E8]" : "text-[#334155]",
            ].join(" ");

            return link.href.startsWith("/") ? (
              <Link key={link.label} href={link.href} className={className}>
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} className={className}>
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/login"
            aria-label="Profil pengguna"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] transition-colors hover:border-[#C7D7FE] hover:bg-[#EFF5FF] hover:text-[#2166E8]"
          >
            <User className="h-4 w-4" />
          </Link>

          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-[#2166E8] px-5 text-[13.5px] font-semibold text-white shadow-[0_2px_6px_rgba(33,102,232,0.22)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98]"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="detail-mobile-nav"
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] transition-colors hover:bg-[#EFF5FF] hover:text-[#2166E8] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="detail-mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-[#EEF1F7] bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const className = [
                "rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-[#F3F6FD] hover:text-[#2166E8]",
                link.active ? "bg-[#EFF5FF] font-semibold text-[#2166E8]" : "text-[#334155]",
              ].join(" ");

              return link.href.startsWith("/") ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={className}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={className}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-2.5 border-t border-[#EEF1F7] pt-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Profil pengguna"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
            >
              <User className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 flex-1 items-center justify-center rounded-[10px] bg-[#2166E8] text-[14px] font-semibold text-white transition-colors hover:bg-[#1954C7]"
            >
              Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
