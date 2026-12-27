import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E8EDF5] bg-white">
      <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex flex-wrap items-center gap-2 text-[13px] text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/35 rounded-md"
        >
          <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#2166E8] text-white"
              aria-hidden="true"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.426 2.574a1.25 1.25 0 0 0-1.334-.263L2.88 9.218a1.25 1.25 0 0 0 .06 2.34l6.793 2.264 2.264 6.793a1.25 1.25 0 0 0 2.34.06l6.907-17.212a1.25 1.25 0 0 0-.818-1.889Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            Lintasa
          </span>
          <span className="text-[#CBD5E1]" aria-hidden="true">
            —
          </span>
          <span>Peta &amp; Ulasan Tempat Terpercaya</span>
        </Link>

        {/* Links */}
        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#475569]"
        >
          <a
            href="#tempat-populer"
            className="transition-colors hover:text-[#2166E8]"
          >
            Jelajah Tempat
          </a>
          <Link
            href="/register"
            className="transition-colors hover:text-[#2166E8]"
          >
            Daftar Mitra
          </Link>
          <a
            href="#tentang"
            className="transition-colors hover:text-[#2166E8]"
          >
            Kebijakan Privasi
          </a>
        </nav>
      </div>
    </footer>
  );
}
