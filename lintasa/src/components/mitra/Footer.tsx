import Link from "next/link";
import { Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E6ECF5] bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
        <Link
          href="/"
          className="inline-flex flex-wrap items-center gap-2 text-[13px] text-[#64748B]"
        >
          <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#2166E8] text-white"
              aria-hidden="true"
            >
              <Send className="h-3 w-3 -ml-0.5" />
            </span>
            Lintasa
          </span>
          <span className="text-[#CBD5E1]" aria-hidden="true">
            —
          </span>
          <span>Peta &amp; Ulasan Tempat Terpercaya</span>
        </Link>

        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#475569]"
        >
          <Link href="/" className="transition-colors hover:text-[#2166E8]">
            Beranda
          </Link>
          <Link
            href="/jelajah"
            className="transition-colors hover:text-[#2166E8]"
          >
            Jelajah Tempat
          </Link>
          <Link
            href="/detail-tempat"
            className="transition-colors hover:text-[#2166E8]"
          >
            Kebijakan Privasi
          </Link>
        </nav>
      </div>
    </footer>
  );
}
