"use client";

import Image from "next/image";

interface HeroSectionProps {
  onLocateMe: () => void;
  isLocating: boolean;
  locateMessage: string | null;
}

export function HeroSection({
  onLocateMe,
  isLocating,
  locateMessage,
}: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="mx-auto max-w-[1220px] px-3 pt-4 sm:px-6 sm:pt-5"
    >
      <div className="relative overflow-hidden rounded-[24px] border border-[#EBF0F8] bg-white shadow-[0_10px_36px_-14px_rgba(15,23,42,0.06)]">
        {/* Background Coastal Image (Desktop right side seamless blend) */}
        <div className="relative grid grid-cols-1 lg:min-h-[380px] lg:grid-cols-12">
          {/* Right Image Layer on Desktop */}
          <div className="pointer-events-none hidden lg:block">
            <Image
              src="/images/hero-coast.jpg"
              alt="Dermaga kayu tepi laut tropis di Nusantara"
              fill
              priority
              sizes="(min-width: 1024px) 1200px, 100vw"
              className="object-cover object-right"
            />
            {/* Smooth white-to-transparent blend so left copy is razor sharp */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 via-42% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/60 to-transparent" />
          </div>

          {/* Left Content Column */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-11 lg:col-span-7 lg:px-12 lg:pb-16 lg:pt-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2166E8]">
              Jelajah Nusantara
            </p>

            <h1 className="mt-3 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0B1220] sm:text-[42px] lg:text-[48px]">
              Temukan Tempat,
              <br />
              Bagikan <span className="text-[#2166E8]">Cerita</span>
            </h1>

            <p className="mt-4 max-w-[430px] text-[14px] leading-[1.65] text-[#526071] sm:text-[15px]">
              Jelajahi tempat singgah pilihan, kuliner lokal, dan destinasi wisata
              lengkap dengan ulasan komunitas serta info mitra terpercaya.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onLocateMe}
                disabled={isLocating}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#D4DFF2] bg-white px-4 text-[13px] font-semibold text-[#1E3A5F] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-[#2166E8] hover:bg-[#F4F8FF] hover:text-[#2166E8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2166E8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3" />
                  <path d="M12 19v3" />
                  <path d="M2 12h3" />
                  <path d="M19 12h3" />
                </svg>
                {isLocating ? "Mencari lokasi..." : "Cari di sekitarku"}
              </button>

              {locateMessage && (
                <span className="text-[12px] font-medium text-[#2166E8]">
                  {locateMessage}
                </span>
              )}
            </div>
          </div>

          {/* Mobile/Tablet Image Card */}
          <div className="relative h-[220px] w-full overflow-hidden sm:h-[260px] lg:hidden">
            <Image
              src="/images/hero-coast.jpg"
              alt="Dermaga kayu tepi laut tropis di Nusantara"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
