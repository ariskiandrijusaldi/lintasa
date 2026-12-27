"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { formatReviewCount, type PlaceItem } from "@/data/places";

interface PlaceDetailModalProps {
  place: PlaceItem | null;
  onClose: () => void;
}

export function PlaceDetailModal({ place, onClose }: PlaceDetailModalProps) {
  useEffect(() => {
    if (!place) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [place, onClose]);

  if (!place) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-[220px] w-full bg-[#EEF2F8]">
          <Image
            src={place.image}
            alt={place.imageAlt}
            fill
            sizes="(max-width: 560px) 100vw, 520px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail tempat"
            className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0F172A] shadow-md transition-colors hover:bg-white hover:text-[#2166E8]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {place.isPartner && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-bold text-[#2166E8] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2166E8]" aria-hidden="true" />
              Mitra Terverifikasi
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#EFF5FF] px-3 py-1 text-[11.5px] font-semibold text-[#2166E8]">
              {place.categoryLabel}
            </span>
            <span className="text-[12.5px] font-semibold text-[#475569]">
              {place.priceLabel}
            </span>
          </div>

          <h3
            id="place-detail-title"
            className="mt-3 text-[20px] font-bold leading-snug text-[#0F172A]"
          >
            {place.name}
          </h3>

          <p className="mt-1 text-[13px] text-[#64748B]">
            {place.location} · {place.distanceLabel} ({place.durationLabel}) · ★{" "}
            <strong className="text-[#0F172A]">{place.rating.toFixed(1)}</strong>{" "}
            ({formatReviewCount(place.reviewCount)} ulasan)
          </p>

          <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#475569]">
            {place.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {place.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-[#F4F6FA] px-2.5 py-1 text-[11.5px] font-medium text-[#334155]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 rounded-[12px] border border-[#E2ECFE] bg-[#F5F9FF] px-3.5 py-2.5 text-[12px] text-[#1E40AF]">
            Data pratinjau sementara (mock data). Halaman detail penuh akan
            terhubung saat API tempat sudah tersedia.
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 cursor-pointer rounded-[10px] border border-[#DCE3EF] bg-white px-4 text-[13.5px] font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
            >
              Tutup
            </button>
            <Link
              href={`/tempat/${place.id}`}
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#2166E8] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1954C7]"
            >
              Lihat Detail Lengkap →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
