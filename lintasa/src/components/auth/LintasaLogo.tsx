import Link from "next/link";

interface LintasaLogoProps {
  href?: string;
}

export function LintasaLogo({ href = "/" }: LintasaLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D64F6]/40"
      aria-label="Lintasa - Kembali ke Beranda"
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#0D64F6] text-white shadow-[0_6px_16px_-4px_rgba(13,100,246,0.45)]"
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="-ml-0.5 mt-0.5"
        >
          <path
            d="M21.426 2.574a1.25 1.25 0 0 0-1.334-.263L2.88 9.218a1.25 1.25 0 0 0 .06 2.34l6.793 2.264 2.264 6.793a1.25 1.25 0 0 0 2.34.06l6.907-17.212a1.25 1.25 0 0 0-.818-1.889Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="text-[25px] font-bold leading-none tracking-[-0.025em] text-[#0B1220]">
        Lintasa
      </span>
    </Link>
  );
}
