"use client";

import { useMemo, useState } from "react";
import {
  EXPLORE_PLACES,
  type BudgetFilter,
  type ExploreCategory,
  type ExploreMode,
  type ExplorePlace,
} from "@/data/explore-places";
import { Navbar } from "./Navbar";
import { PageHeader } from "./PageHeader";
import { SearchFilter } from "./SearchFilter";
import { PlaceGrid } from "./PlaceGrid";
import { ExploreMap } from "./ExploreMap";
import { Footer } from "./Footer";

export function ExplorePageClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [budget, setBudget] = useState<BudgetFilter>("semua");
  const [onlyPartners, setOnlyPartners] = useState(false);
  const [mode, setMode] = useState<ExploreMode>("dekat");
  const [category, setCategory] = useState<ExploreCategory>("semua");
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const filteredPlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = EXPLORE_PLACES.filter((place) => {
      if (category !== "semua" && place.category !== category) return false;
      if (budget !== "semua" && place.budget !== budget) return false;
      if (onlyPartners && !place.isPartner) return false;
      if (query) {
        const text =
          `${place.name} ${place.city} ${place.categoryLabel} ${place.description}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (mode === "dekat") {
      sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (mode === "terbaik") {
      sorted.sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
    } else {
      sorted.sort(
        (a, b) => Number(b.isPartner) - Number(a.isPartner) || b.rating - a.rating
      );
    }

    return sorted;
  }, [searchQuery, budget, onlyPartners, mode, category]);

  function handleSelectPlace(place: ExplorePlace) {
    setSelectedPlaceId((prev) => (prev === place.id ? null : place.id));
  }

  function handleResetFilters() {
    setSearchQuery("");
    setBudget("semua");
    setOnlyPartners(false);
    setMode("dekat");
    setCategory("semua");
    setSelectedPlaceId(null);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F5F6FC] text-[#0F172A]">
      <Navbar />

      <main className="mx-auto max-w-[1240px] space-y-5 px-4 py-6 sm:px-6 sm:py-7">
        <PageHeader totalPlaces={filteredPlaces.length} />

        <SearchFilter
          searchQuery={searchQuery}
          budget={budget}
          onlyPartners={onlyPartners}
          mode={mode}
          category={category}
          onSearchChange={setSearchQuery}
          onBudgetChange={setBudget}
          onOnlyPartnersChange={setOnlyPartners}
          onModeChange={setMode}
          onCategoryChange={setCategory}
        />

        {/* Two-Column Main Content */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <PlaceGrid
              places={filteredPlaces}
              selectedPlaceId={selectedPlaceId}
              onSelectPlace={handleSelectPlace}
              onResetFilters={handleResetFilters}
            />
          </div>

          <div className="lg:col-span-5">
            <ExploreMap
              places={filteredPlaces}
              selectedPlaceId={selectedPlaceId}
              onSelectPlace={handleSelectPlace}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
