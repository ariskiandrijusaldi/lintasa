"use client";

import type { ExplorePlace } from "@/data/explore-places";
import { PlaceCard } from "./PlaceCard";

interface PlaceGridProps {
  places: ExplorePlace[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: ExplorePlace) => void;
  onResetFilters: () => void;
}

export function PlaceGrid({
  places,
  selectedPlaceId,
  onSelectPlace,
  onResetFilters,
}: PlaceGridProps) {
  if (places.length === 0) {
    return (
      <div className="rounded-[18px] border border-[#E5EBF5] bg-white px-6 py-12 text-center shadow-[0_6px_22px_-12px_rgba(15,23,42,0.06)]">
        <p className="text-[15px] font-bold text-[#0F172A]">
          Tidak ada tempat yang sesuai filter.
        </p>
        <p className="mt-1 text-[13px] text-[#64748B]">
          Coba hapus kata kunci atau ubah pilihan kategori, anggaran, atau mitra.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 h-10 cursor-pointer rounded-[10px] bg-[#2166E8] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1954C7]"
        >
          Reset Semua Filter
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {places.map((place, index) => (
        <PlaceCard
          key={place.id}
          place={place}
          rank={index + 1}
          isSelected={selectedPlaceId === place.id}
          onSelect={onSelectPlace}
        />
      ))}
    </div>
  );
}
