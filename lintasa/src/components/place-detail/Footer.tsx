import Link from "next/link";
import { Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-[#E6ECF5] bg-white">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[16px] font-bold text-[#0F172A]"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#2166E8] text-white"
                aria-hidden="true"
              >
                <Send className="h-3.5 w-3.5 -ml-0.5" />
              </span>
              Lintasa
            </Link>
            <p className="mt-1.5 text-[12.5px] text-[#64748B]">
              Peta &amp; Ulasan Tempat Terpercaya di seluruh Nusantara.
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#475569]"
          >
            <Link
              href="/#tempat-populer"
              className="transition-colors hover:text-[#2166E8]"
            >
              Jelajah Tempat
            </Link>
            <a
              href="#ulasan-pengunjung"
              className="transition-colors hover:text-[#2166E8]"
            >
              Bantuan
            </a>
            <Link
              href="/register"
              className="transition-colors hover:text-[#2166E8]"
            >
              Kebijakan Privasi
            </Link>
          </nav>
        </div>

        <div className="mt-6 border-t border-[#F0F3F9] pt-4 text-[12px] text-[#94A3B8]">
          © 2026 Lintasa. Hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
