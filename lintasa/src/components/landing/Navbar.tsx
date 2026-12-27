"use client";

import Link from "next/link";
import { useState } from "react";
import { LintasaLogo } from "@/components/auth/LintasaLogo";

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Jelajah Tempat", href: "/jelajah" },
  { label: "Mitra", href: "/mitra" },
  { label: "Ulasan", href: "#tempat-populer" },
  { label: "Tentang Kami", href: "#tentang" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-[1220px] rounded-[18px] border border-[#E9EDF5] bg-white/95 px-4 py-2.5 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.08)] backdrop-blur-md sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="shrink-0">
            <LintasaLogo href="/" />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className={[
                  "text-[13.5px] font-medium transition-colors duration-150 hover:text-[#2166E8]",
                  index === 0 ? "font-semibold text-[#2166E8]" : "text-[#334155]",
                ].join(" ")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/login"
              aria-label="Profil pengguna"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] transition-colors hover:border-[#C7D7FE] hover:bg-[#EFF5FF] hover:text-[#2166E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/35"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>

            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-[10px] bg-[#2166E8] px-5 text-[13.5px] font-semibold text-white shadow-[0_2px_6px_rgba(33,102,232,0.22)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/40 focus-visible:ring-offset-2"
            >
              Masuk
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] transition-colors hover:bg-[#EEF2FF] hover:text-[#2166E8] lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="7" y2="7" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="17" y2="17" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Navigasi seluler"
            className="mt-3 border-t border-[#EEF1F7] pt-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={[
                    "rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-[#F3F6FD] hover:text-[#2166E8]",
                    index === 0 ? "bg-[#EFF5FF] font-semibold text-[#2166E8]" : "text-[#334155]",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2.5 border-t border-[#EEF1F7] pt-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#C7D7FE] hover:text-[#2166E8]"
                aria-label="Profil pengguna"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 flex-1 items-center justify-center rounded-[10px] bg-[#2166E8] text-[14px] font-semibold text-white transition-colors hover:bg-[#1954C7]"
              >
                Masuk
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
