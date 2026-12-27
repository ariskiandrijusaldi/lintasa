"use client";

import { PlusCircle } from "lucide-react";

interface DashboardHeaderProps {
  onAddPlaceClick: () => void;
}

export function DashboardHeader({ onAddPlaceClick }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2166E8]">
          Panel Pengelola Mitra
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] sm:text-[30px]">
          Dasbor Tempat &amp; Ulasan
        </h1>
      </div>

      <button
        type="button"
        onClick={onAddPlaceClick}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 self-start rounded-[11px] bg-[#2166E8] px-5 text-[13.5px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(33,102,232,0.38)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98] sm:self-auto"
      >
        <PlusCircle className="h-4 w-4" />
        Tambah Tempat Baru
      </button>
    </div>
  );
}
