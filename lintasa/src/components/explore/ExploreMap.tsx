"use client";

import dynamic from "next/dynamic";
import type { ExplorePlace } from "@/data/explore-places";

interface ExploreMapProps {
  places: ExplorePlace[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: ExplorePlace) => void;
}

const ExploreMapInner = dynamic(
  () => import("./ExploreMapInner").then((mod) => mod.ExploreMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center bg-[#EEF3FA] text-[13px] font-medium text-[#64748B] sm:h-[400px]">
        Memuat Peta Sumatera Barat...
      </div>
    ),
  }
);

export function ExploreMap({
  places,
  selectedPlaceId,
  onSelectPlace,
}: ExploreMapProps) {
  const selectedPlace = places.find((p) => p.id === selectedPlaceId) ?? null;

  return (
    <aside
      aria-label="Peta interaktif Sumatera Barat"
      className="lg:sticky lg:top-20"
    >
      <div className="overflow-hidden rounded-[20px] border border-[#E5EBF5] bg-white shadow-[0_10px_30px_-14px_rgba(30,58,138,0.12)]">
        {/* Map Card Header */}
        <div className="flex items-center justify-between border-b border-[#F0F3F9] px-5 py-3.5">
          <h2 className="text-[15px] font-bold text-[#0B1220]">
            Peta Sumatera Barat
          </h2>
          <span className="rounded-full bg-[#EFF5FF] px-2.5 py-1 text-[11.5px] font-semibold text-[#2166E8]">
            {places.length} pin aktif
          </span>
        </div>

        {/* Leaflet Map */}
        <div className="relative w-full overflow-hidden">
          <ExploreMapInner
            places={places}
            selectedPlaceId={selectedPlaceId}
            onSelectPlace={onSelectPlace}
          />
        </div>

        {/* Legend & Selected Info */}
        <div className="border-t border-[#F0F3F9] bg-[#FAFBFD] px-5 py-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-full bg-[#0EA5E9] ring-2 ring-[#0EA5E9]/25"
                aria-hidden="true"
              />
              Posisi Anda
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2166E8] text-[10px] font-bold text-white"
                aria-hidden="true"
              >
                1
              </span>
              Urutan kartu peringkat
            </span>
          </div>

          {selectedPlace && (
            <p className="mt-2.5 rounded-[9px] border border-[#D4E3FF] bg-[#EFF5FF] px-3 py-1.5 text-[12px] font-medium text-[#1E40AF]">
              Terpilih: <strong>{selectedPlace.name}</strong> ({selectedPlace.distanceText})
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
