"use client";

import type { FormEvent } from "react";
import {
  CATEGORY_OPTIONS,
  FILTER_OPTIONS,
  PRICE_OPTIONS,
  type CategoryId,
  type FilterId,
  type PriceLevel,
} from "@/data/places";

interface SearchFilterCardProps {
  activeCategory: CategoryId;
  activeFilter: FilterId;
  searchQuery: string;
  locationQuery: string;
  priceLevel: PriceLevel;
  onCategoryChange: (category: CategoryId) => void;
  onFilterChange: (filter: FilterId) => void;
  onSearchQueryChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onPriceLevelChange: (value: PriceLevel) => void;
  onSubmitSearch: () => void;
}

function CategoryIcon({ id, active }: { id: Exclude<CategoryId, "all">; active: boolean }) {
  const color = active ? "#2166E8" : "#64748B";

  switch (id) {
    case "wisata":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case "kuliner":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case "kafe":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2v2" />
          <path d="M14 2v2" />
          <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
          <path d="M6 2v2" />
        </svg>
      );
    case "penginapan":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4v16" />
          <path d="M2 8h18a2 2 0 0 1 2 2v10" />
          <path d="M2 17h20" />
          <path d="M6 8v9" />
        </svg>
      );
  }
}

export function SearchFilterCard({
  activeCategory,
  activeFilter,
  searchQuery,
  locationQuery,
  priceLevel,
  onCategoryChange,
  onFilterChange,
  onSearchQueryChange,
  onLocationChange,
  onPriceLevelChange,
  onSubmitSearch,
}: SearchFilterCardProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitSearch();
  }

  return (
    <div className="relative z-20 mx-auto max-w-[1140px] px-3 sm:px-6 lg:-mt-10">
      <div className="mt-4 rounded-[20px] border border-[#E7ECF5] bg-white p-4 shadow-[0_14px_38px_-14px_rgba(30,58,138,0.12)] sm:p-5 lg:mt-0">
        {/* Top Row: Categories & Quick Filters */}
        <div className="flex flex-col gap-3 border-b border-[#F0F3F9] pb-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div
            role="tablist"
            aria-label="Kategori tempat"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_OPTIONS.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() =>
                    onCategoryChange(isActive ? "all" : category.id)
                  }
                  className={[
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-150",
                    isActive
                      ? "bg-[#EFF5FF] text-[#2166E8] ring-1 ring-[#D4E3FF]"
                      : "bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]",
                  ].join(" ")}
                >
                  <CategoryIcon id={category.id} active={isActive} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sort/Quick Filters */}
          <div
            role="group"
            aria-label="Filter urutan tempat"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onFilterChange(filter.id)}
                  aria-pressed={isActive}
                  className={[
                    "cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-150",
                    isActive
                      ? "bg-[#2166E8] text-white shadow-[0_2px_8px_rgba(33,102,232,0.28)]"
                      : "bg-transparent text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]",
                  ].join(" ")}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: 4-Part Search Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.7fr_1.1fr_0.95fr_auto] lg:items-end"
        >
          {/* 1. Tulis Lokasi / Keyword */}
          <div>
            <label
              htmlFor="search-keyword"
              className="mb-1.5 block text-[11.5px] font-semibold text-[#334155]"
            >
              Tulis Lokasi
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                </svg>
              </span>
              <input
                id="search-keyword"
                type="text"
                value={searchQuery}
                onChange={(event) => onSearchQueryChange(event.target.value)}
                placeholder="Sarapan murah dekat sini, sate enak..."
                className="h-11 w-full rounded-[12px] border border-[#DFE6F2] bg-[#F5F7FC] pl-9 pr-3.5 text-[13.5px] text-[#0F172A] placeholder:text-[#7E8A9E] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
              />
            </div>
          </div>

          {/* 2. Lokasi */}
          <div>
            <label
              htmlFor="search-location"
              className="mb-1.5 block text-[11.5px] font-semibold text-[#334155]"
            >
              Lokasi
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <input
                id="search-location"
                type="text"
                value={locationQuery}
                onChange={(event) => onLocationChange(event.target.value)}
                placeholder="Bandung, Jawa Barat"
                className="h-11 w-full rounded-[12px] border border-[#DFE6F2] bg-[#F5F7FC] pl-9 pr-3.5 text-[13.5px] font-medium text-[#0F172A] placeholder:text-[#7E8A9E] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
              />
            </div>
          </div>

          {/* 3. Level Harga */}
          <div>
            <label
              htmlFor="search-price"
              className="mb-1.5 block text-[11.5px] font-semibold text-[#334155]"
            >
              Level Harga
            </label>
            <div className="relative">
              <select
                id="search-price"
                value={priceLevel}
                onChange={(event) =>
                  onPriceLevelChange(event.target.value as PriceLevel)
                }
                className="h-11 w-full appearance-none rounded-[12px] border border-[#DFE6F2] bg-[#F5F7FC] pl-3.5 pr-9 text-[13.5px] font-medium text-[#0F172A] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
              >
                {PRICE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </div>
          </div>

          {/* 4. Submit Button */}
          <button
            type="submit"
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#2166E8] px-6 text-[13.5px] font-semibold text-white shadow-[0_4px_14px_-2px_rgba(33,102,232,0.4)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/40 focus-visible:ring-offset-2 lg:w-auto lg:whitespace-nowrap"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Cari Tempat
          </button>
        </form>
      </div>
    </div>
  );
}
