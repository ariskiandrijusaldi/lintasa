"use client";

import {
  BadgeCheck,
  ChevronDown,
  Navigation,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  CATEGORY_FILTER_OPTIONS,
  MODE_OPTIONS,
  type BudgetFilter,
  type ExploreCategory,
  type ExploreMode,
} from "@/data/explore-places";

interface SearchFilterProps {
  searchQuery: string;
  budget: BudgetFilter;
  onlyPartners: boolean;
  mode: ExploreMode;
  category: ExploreCategory;
  onSearchChange: (value: string) => void;
  onBudgetChange: (value: BudgetFilter) => void;
  onOnlyPartnersChange: (value: boolean) => void;
  onModeChange: (value: ExploreMode) => void;
  onCategoryChange: (value: ExploreCategory) => void;
}

function ModeIcon({ mode, active }: { mode: ExploreMode; active: boolean }) {
  const color = active ? "text-white" : "text-[#64748B]";
  switch (mode) {
    case "dekat":
      return <Navigation className={`h-3.5 w-3.5 ${color}`} />;
    case "terbaik":
      return <Star className={`h-3.5 w-3.5 ${color}`} />;
    case "pas":
      return <Sparkles className={`h-3.5 w-3.5 ${color}`} />;
  }
}

export function SearchFilter({
  searchQuery,
  budget,
  onlyPartners,
  mode,
  category,
  onSearchChange,
  onBudgetChange,
  onOnlyPartnersChange,
  onModeChange,
  onCategoryChange,
}: SearchFilterProps) {
  return (
    <section
      aria-label="Pencarian dan filter tempat"
      className="rounded-[18px] border border-[#E5EBF5] bg-white p-4 shadow-[0_8px_28px_-14px_rgba(30,58,138,0.1)]"
    >
      {/* Row 1: Search Input + Budget + Partner Toggle */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Tanya Lintasa wisata keluarga sejuk atau kuliner dekat sini..."
            aria-label="Cari tempat di Sumatera Barat"
            className="h-10 w-full rounded-[11px] border border-[#DFE6F2] bg-[#F6F8FD] pl-10 pr-4 text-[13px] text-[#0F172A] placeholder:text-[#7E8A9E] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
          />
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Budget Dropdown */}
          <div className="relative sm:min-w-[175px]">
            <Wallet className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            <select
              value={budget}
              onChange={(event) =>
                onBudgetChange(event.target.value as BudgetFilter)
              }
              aria-label="Filter kategori anggaran"
              className="h-10 w-full appearance-none rounded-[11px] border border-[#DFE6F2] bg-[#F6F8FD] pl-8 pr-8 text-[12.5px] font-medium text-[#1E293B] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          </div>

          {/* Official Partner Toggle */}
          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[11px] border border-[#DFE6F2] bg-[#F6F8FD] px-3.5 text-[12.5px] font-semibold text-[#334155] transition-colors hover:border-[#C7D7FE] hover:bg-[#EFF5FF] whitespace-nowrap">
            <input
              type="checkbox"
              checked={onlyPartners}
              onChange={(event) => onOnlyPartnersChange(event.target.checked)}
              className="h-3.5 w-3.5 rounded accent-[#2166E8]"
            />
            <BadgeCheck
              className={`h-3.5 w-3.5 ${
                onlyPartners ? "text-[#2166E8]" : "text-[#94A3B8]"
              }`}
            />
            <span>Hanya Mitra Resmi</span>
          </label>
        </div>
      </div>

      {/* Row 2: Mode Filters + Category Filters */}
      <div className="mt-3.5 flex flex-col gap-3 border-t border-[#F0F3F9] pt-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Mode Group */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#64748B]">Mode:</span>
          {MODE_OPTIONS.map((item) => {
            const active = mode === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => onModeChange(item.value)}
                className={[
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-150",
                  active
                    ? "bg-[#2166E8] text-white shadow-[0_2px_8px_rgba(33,102,232,0.28)]"
                    : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#C7D7FE] hover:text-[#2166E8]",
                ].join(" ")}
              >
                <ModeIcon mode={item.value} active={active} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter kategori tempat"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_FILTER_OPTIONS.map((item) => {
            const active = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(item.value)}
                className={[
                  "cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-150",
                  active
                    ? "bg-[#E8F0FE] text-[#2166E8] ring-1 ring-[#C7D9FC]"
                    : "bg-transparent text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
