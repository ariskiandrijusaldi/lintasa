"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, User, X } from "lucide-react";
import { LintasaLogo } from "@/components/auth/LintasaLogo";

interface NavbarProps {
  onLogoutClick: () => void;
}

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Jelajah Tempat", href: "/jelajah" },
  { label: "Mitra", href: "/mitra", active: true },
  { label: "Ulasan", href: "/detail-tempat#ulasan-pengunjung" },
  { label: "Tentang Kami", href: "/#tentang" },
];

export function Navbar({ onLogoutClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8EDF5] bg-white/95 shadow-[0_2px_14px_-8px_rgba(15,23,42,0.08)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <div className="shrink-0">
          <LintasaLogo href="/" />
        </div>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={[
                "relative py-1 text-[13.5px] font-medium transition-colors hover:text-[#2166E8]",
                item.active ? "font-semibold text-[#2166E8]" : "text-[#334155]",
              ].join(" ")}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[11px] h-[2px] rounded-full bg-[#2166E8]"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/mitra"
            aria-label="Profil mitra"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] transition-colors hover:border-[#C7D7FE] hover:bg-[#EFF5FF] hover:text-[#2166E8]"
          >
            <User className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onLogoutClick}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[10px] bg-[#2166E8] px-5 text-[13.5px] font-semibold text-white shadow-[0_2px_6px_rgba(33,102,232,0.22)] transition-all hover:bg-[#1954C7] active:scale-[0.98]"
          >
            Keluar
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mitra-mobile-nav"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] hover:bg-[#EFF5FF] hover:text-[#2166E8] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mitra-mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-[#EEF1F7] bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-[#F3F6FD] hover:text-[#2166E8]",
                  item.active ? "bg-[#EFF5FF] font-semibold text-[#2166E8]" : "text-[#334155]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2.5 border-t border-[#EEF1F7] pt-3">
            <Link
              href="/mitra"
              onClick={() => setMobileOpen(false)}
              aria-label="Profil mitra"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
            >
              <User className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onLogoutClick();
              }}
              className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#2166E8] text-[14px] font-semibold text-white hover:bg-[#1954C7]"
            >
              Keluar
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
