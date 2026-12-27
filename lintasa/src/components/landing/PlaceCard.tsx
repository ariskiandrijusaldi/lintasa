"use client";

import Image from "next/image";
import { formatReviewCount, type PlaceItem } from "@/data/places";

interface PlaceCardProps {
  place: PlaceItem;
  onSelect: (place: PlaceItem) => void;
}

function getPriceColorClass(priceLevel: PlaceItem["priceLevel"]): string {
  switch (priceLevel) {
    case "murah":
      return "text-[#16A34A]";
    case "menengah":
      return "text-[#2166E8]";
    case "mahal":
      return "text-[#D97706]";
  }
}

export function PlaceCard({ place, onSelect }: PlaceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E6ECF5] bg-white shadow-[0_6px_22px_-12px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C7D7FE] hover:shadow-[0_14px_30px_-12px_rgba(33,102,232,0.16)]">
      <button
        type="button"
        onClick={() => onSelect(place)}
        className="flex h-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2166E8]/40"
        aria-label={`Lihat detail ${place.name}`}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF2F8]">
          <Image
            src={place.image}
            alt={place.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {place.isPartner && (
            <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#2166E8] shadow-[0_2px_8px_rgba(15,23,42,0.12)] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2166E8]" aria-hidden="true" />
              Mitra
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4">
          <h3 className="text-[14.5px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#2166E8]">
            {place.name}
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#64748B]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="truncate">{place.categoryLabel}</span>
          </div>

          <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#7E8A9E]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18" />
              <path d="M7 12h10" />
              <path d="M10 18h4" />
            </svg>
            <span>
              {place.distanceLabel} · {place.durationLabel}
            </span>
          </div>

          {/* Footer: Rating & Price */}
          <div className="mt-auto flex items-end justify-between border-t border-[#F0F3F9] pt-3">
            <div className="flex items-center gap-1">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#F59E0B"
                stroke="#F59E0B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-[12.5px] font-bold text-[#0F172A]">
                {place.rating.toFixed(1)}
              </span>
              <span className="text-[11.5px] text-[#7E8A9E]">
                ({formatReviewCount(place.reviewCount)})
              </span>
            </div>

            <div className="text-right">
              <span className="block text-[10px] font-medium leading-none text-[#7E8A9E]">
                Harga
              </span>
              <span
                className={`mt-1 block text-[12px] font-bold leading-none ${getPriceColorClass(
                  place.priceLevel
                )}`}
              >
                {place.priceLabel}
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
