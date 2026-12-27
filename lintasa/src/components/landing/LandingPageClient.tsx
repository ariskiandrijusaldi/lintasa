"use client";

import { useMemo, useState } from "react";
import {
  POPULAR_PLACES,
  type CategoryId,
  type FilterId,
  type PlaceItem,
  type PriceLevel,
} from "@/data/places";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { SearchFilterCard } from "./SearchFilterCard";
import { ValueProps } from "./ValueProps";
import { PlaceCard } from "./PlaceCard";
import { PlaceDetailModal } from "./PlaceDetailModal";
import { NewsletterBanner } from "./NewsletterBanner";
import { Footer } from "./Footer";

export function LandingPageClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [activeFilter, setActiveFilter] = useState<FilterId>("dekat");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("Bandung, Jawa Barat");
  const [priceLevel, setPriceLevel] = useState<PriceLevel>("all");
  const [appliedKeyword, setAppliedKeyword] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<PlaceItem | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locateMessage, setLocateMessage] = useState<string | null>(null);
  const [searchNotice, setSearchNotice] = useState<string | null>(null);

  const filteredPlaces = useMemo(() => {
    const keyword = appliedKeyword.trim().toLowerCase();

    const list = POPULAR_PLACES.filter((place) => {
      if (activeCategory !== "all" && place.categoryId !== activeCategory) {
        return false;
      }
      if (priceLevel !== "all" && place.priceLevel !== priceLevel) {
        return false;
      }
      if (keyword) {
        const haystack =
          `${place.name} ${place.categoryLabel} ${place.location} ${place.description}`.toLowerCase();
        if (!haystack.includes(keyword)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    if (activeFilter === "dekat") {
      sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (activeFilter === "terbaik") {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      sorted.sort(
        (a, b) => Number(b.isPartner) - Number(a.isPartner) || b.rating - a.rating
      );
    }

    return sorted;
  }, [activeCategory, activeFilter, appliedKeyword, priceLevel]);

  function handleLocateMe() {
    setLocateMessage(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocateMessage("Browser tidak mendukung geolokasi.");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(3);
        const lng = position.coords.longitude.toFixed(3);
        setLocationQuery(`Lokasi Anda (${lat}, ${lng})`);
        setLocateMessage("Lokasi berhasil diperbarui.");
        setIsLocating(false);
      },
      () => {
        setLocateMessage("Izin lokasi ditolak. Menggunakan lokasi default.");
        setIsLocating(false);
      },
      { timeout: 6000 }
    );
  }

  function handleSearchSubmit() {
    setAppliedKeyword(searchQuery);
    const parts: string[] = [];
    if (searchQuery.trim()) parts.push(`"${searchQuery.trim()}"`);
    if (locationQuery.trim()) parts.push(`di ${locationQuery.trim()}`);
    if (priceLevel !== "all") parts.push(`harga ${priceLevel}`);

    setSearchNotice(
      parts.length > 0
        ? `Menampilkan filter data sementara untuk ${parts.join(" ")}.`
        : "Menampilkan semua tempat populer sementara."
    );

    const section = document.getElementById("tempat-populer");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleResetFilters() {
    setActiveCategory("all");
    setActiveFilter("dekat");
    setSearchQuery("");
    setAppliedKeyword("");
    setPriceLevel("all");
    setSearchNotice(null);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F8FC] text-[#0F172A]">
      <Navbar />

      <main>
        <HeroSection
          onLocateMe={handleLocateMe}
          isLocating={isLocating}
          locateMessage={locateMessage}
        />

        <SearchFilterCard
          activeCategory={activeCategory}
          activeFilter={activeFilter}
          searchQuery={searchQuery}
          locationQuery={locationQuery}
          priceLevel={priceLevel}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setSearchNotice(null);
          }}
          onFilterChange={setActiveFilter}
          onSearchQueryChange={setSearchQuery}
          onLocationChange={setLocationQuery}
          onPriceLevelChange={(val) => {
            setPriceLevel(val);
            setSearchNotice(null);
          }}
          onSubmitSearch={handleSearchSubmit}
        />

        <ValueProps />

        {/* Popular Places Section */}
        <section
          id="tempat-populer"
          className="scroll-mt-24 bg-[#F1F4FA]/70 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2166E8]">
                  Jelajahi Tempat Pilihan
                </p>
                <h2 className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B1220] sm:text-[28px]">
                  Tempat Populer
                </h2>
              </div>

              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 self-start text-[13px] font-semibold text-[#2166E8] transition-colors hover:text-[#1954C7] sm:self-auto"
              >
                Lihat Semua Tempat
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>

            {searchNotice && (
              <div
                role="status"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#D4E3FF] bg-[#EFF5FF] px-4 py-2.5 text-[12.5px] text-[#1E40AF]"
              >
                <span>{searchNotice}</span>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer font-semibold underline hover:text-[#1E3A8A]"
                >
                  Reset Filter
                </button>
              </div>
            )}

            {filteredPlaces.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredPlaces.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    onSelect={setSelectedPlace}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-[18px] border border-[#E6ECF5] bg-white px-6 py-10 text-center">
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Belum ada tempat yang cocok dengan filter saat ini.
                </p>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Coba ubah kata kunci, kategori, atau level harga untuk melihat
                  pilihan lainnya.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 h-10 cursor-pointer rounded-[10px] bg-[#2166E8] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1954C7]"
                >
                  Tampilkan Semua Tempat
                </button>
              </div>
            )}
          </div>
        </section>

        <NewsletterBanner />
      </main>

      <Footer />

      <PlaceDetailModal
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
      />
    </div>
  );
}
