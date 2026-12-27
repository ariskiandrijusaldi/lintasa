"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Navigation, Star } from "lucide-react";
import type { ExplorePlace } from "@/data/explore-places";

interface PlaceCardProps {
  place: ExplorePlace;
  rank: number;
  isSelected: boolean;
  onSelect: (place: ExplorePlace) => void;
}

export function PlaceCard({
  place,
  rank,
  isSelected,
  onSelect,
}: PlaceCardProps) {
  return (
    <article
      onClick={() => onSelect(place)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(place);
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      aria-label={`Sorot ${place.name} di peta`}
      className={[
        "group flex h-full cursor-pointer flex-col overflow-hidden rounded-[18px] border bg-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/40",
        isSelected
          ? "border-[#2166E8] shadow-[0_12px_28px_-10px_rgba(33,102,232,0.28)] ring-2 ring-[#2166E8]/15"
          : "border-[#E5EBF5] shadow-[0_6px_22px_-12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-[#C7D7FE] hover:shadow-[0_12px_26px_-12px_rgba(33,102,232,0.16)]",
      ].join(" ")}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2F8]">
        <Image
          src={place.image}
          alt={place.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Rank Badge (Top Left) */}
        <span
          className={[
            "absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-[12.5px] font-bold text-white shadow-[0_3px_10px_rgba(15,23,42,0.25)]",
            isSelected ? "bg-[#1954C7]" : "bg-[#2166E8]",
          ].join(" ")}
        >
          {rank}
        </span>

        {/* Partner Badge (Top Right) */}
        {place.isPartner && (
          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#1E3A8A] shadow-[0_2px_8px_rgba(15,23,42,0.12)] backdrop-blur-sm">
            <BadgeCheck className="h-3.5 w-3.5 text-[#2166E8]" />
            Mitra
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-[14.5px] font-bold leading-snug text-[#0B1220] transition-colors group-hover:text-[#2166E8]">
            {place.name}
          </h2>
        </div>

        <p className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2166E8]">
          <Navigation className="h-3 w-3 shrink-0" />
          <span>
            {place.distanceText} · {place.durationText}
          </span>
        </p>

        <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-[#64748B]">
          {place.description}
        </p>

        {/* Bottom Meta Row */}
        <div className="mt-auto flex items-center justify-between border-t border-[#F0F3F9] pt-3">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="text-[12.5px] font-bold text-[#0F172A]">
              {place.rating.toFixed(1)}
            </span>
            <span className="text-[11.5px] text-[#7E8A9E]">
              ({place.reviewCount.toLocaleString("id-ID")})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={place.detailHref}
              onClick={(event) => event.stopPropagation()}
              className="text-[11.5px] font-semibold text-[#64748B] transition-colors hover:text-[#2166E8] hover:underline"
            >
              Detail
            </Link>
            <span className="text-[12.5px] font-bold text-[#15803D]">
              {place.priceLabel}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
