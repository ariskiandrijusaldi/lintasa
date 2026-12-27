"use client";

import { useState } from "react";
import {
  Bookmark,
  ExternalLink,
  Flag,
  MapPin,
  Phone,
  CheckCircle2,
} from "lucide-react";
import type { PlaceDetailData } from "@/data/place-details";

interface SidebarInfoProps {
  place: PlaceDetailData;
}

export function SidebarInfo({ place }: SidebarInfoProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportText, setReportText] = useState("");

  function handleContact() {
    setActionNotice(
      `Kontak mitra: ${place.phoneNumber} (simulasi — pemesanan langsung akan terhubung ke backend).`
    );
  }

  function handleToggleSave() {
    setIsSaved((prev) => {
      const next = !prev;
      setActionNotice(
        next
          ? `"${place.name}" disimpan ke daftar favorit sementara.`
          : `"${place.name}" dihapus dari daftar simpan.`
      );
      return next;
    });
  }

  function handleReportSubmit() {
    if (!reportText.trim()) {
      setActionNotice("Mohon tuliskan keterangan singkat sebelum mengirim laporan.");
      return;
    }
    setActionNotice(
      "Laporan informasi telah dicatat (simulasi frontend — belum terkirim ke server)."
    );
    setReportText("");
    setShowReportForm(false);
  }

  return (
    <aside aria-label="Informasi harga dan lokasi" className="lg:sticky lg:top-20">
      <div className="rounded-[20px] border border-[#E7ECF5] bg-white p-5 shadow-[0_12px_34px_-14px_rgba(30,58,138,0.12)]">
        {/* Price Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
              Lihat Harga
            </p>
            <p className="mt-0.5 text-[22px] font-extrabold leading-tight text-[#2166E8]">
              {place.priceSymbol}
            </p>
          </div>
          <span className="rounded-full bg-[#EEF3FC] px-3 py-1 text-[11.5px] font-semibold text-[#1E3A8A]">
            {place.priceStatus}
          </span>
        </div>

        {/* Rupiah Range */}
        <p className="mt-2 text-[12.5px] text-[#475569]">
          Kisaran pengeluaran:{" "}
          <strong className="text-[#0F172A]">{place.priceRangeText}</strong>
        </p>
        <p className="text-[11.5px] text-[#7E8A9E]">{place.priceNote}</p>

        {/* Mini Map Preview */}
        <div className="mt-4 overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-[#EDF3EE]">
          <div className="relative h-[156px] w-full overflow-hidden">
            {/* Stylized Map Background */}
            <svg
              viewBox="0 0 320 156"
              className="h-full w-full"
              aria-hidden="true"
            >
              <rect width="320" height="156" fill="#EDF3EE" />
              <path
                d="M-10 112 C45 96, 86 128, 138 100 C190 72, 240 120, 330 88"
                stroke="#B8D8BA"
                strokeWidth="22"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-10 42 L330 62"
                stroke="#FFFFFF"
                strokeWidth="6"
                fill="none"
              />
              <path
                d="M84 -10 L118 166"
                stroke="#FFFFFF"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M208 -10 L182 166"
                stroke="#FFFFFF"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M-10 92 L330 120"
                stroke="#F7FAFC"
                strokeWidth="3.5"
                fill="none"
              />
              <circle cx="52" cy="64" r="14" fill="#DCE9DD" />
              <circle cx="268" cy="40" r="18" fill="#DCE9DD" />
              <circle cx="256" cy="126" r="16" fill="#DCE9DD" />
            </svg>

            {/* Center Pin */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2166E8] text-white shadow-[0_6px_14px_rgba(33,102,232,0.45)] ring-4 ring-white/80">
                <MapPin className="h-4.5 w-4.5" />
              </div>
            </div>

            <div className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-0.5 text-[10.5px] font-medium text-[#334155] shadow-xs backdrop-blur-xs">
              {place.coordinates}
            </div>
            <div className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-0.5 text-[10.5px] font-semibold text-[#15803D] shadow-xs backdrop-blur-xs">
              Google Maps Aktif
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={handleContact}
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-[#2166E8] text-[13.5px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(33,102,232,0.38)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            Hubungi / Pesan
          </button>

          <a
            href={place.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-[11px] border border-[#DCE3EF] bg-white text-[13px] font-semibold text-[#1E293B] transition-colors hover:border-[#2166E8] hover:bg-[#F5F9FF] hover:text-[#2166E8]"
          >
            <ExternalLink className="h-4 w-4" />
            Lihat Google Maps
          </a>

          <button
            type="button"
            onClick={handleToggleSave}
            className={[
              "flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] border text-[13px] font-semibold transition-all duration-150",
              isSaved
                ? "border-[#2166E8] bg-[#EFF5FF] text-[#2166E8]"
                : "border-[#DCE3EF] bg-white text-[#1E293B] hover:border-[#C4B5FD] hover:bg-[#F5F3FF] hover:text-[#6D28D9]",
            ].join(" ")}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-[#2166E8]" : ""}`} />
            {isSaved ? "Tersimpan di Favorit" : "Simpan Tempat"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowReportForm((prev) => !prev);
              setActionNotice(null);
            }}
            className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[10px] text-[12.5px] font-medium text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#DC2626]"
          >
            <Flag className="h-3.5 w-3.5" />
            Laporkan Info
          </button>
        </div>

        {/* Inline Report Form */}
        {showReportForm && (
          <div className="mt-3 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] p-3">
            <label
              htmlFor="report-info-input"
              className="block text-[11.5px] font-semibold text-[#991B1B]"
            >
              Bagian mana yang perlu diperbaiki?
            </label>
            <textarea
              id="report-info-input"
              rows={2}
              value={reportText}
              onChange={(event) => setReportText(event.target.value)}
              placeholder="Contoh: Jam buka berubah atau harga terbaru berbeda..."
              className="mt-1.5 w-full rounded-[8px] border border-[#FCA5A5] bg-white p-2 text-[12px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#DC2626] focus:outline-none"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowReportForm(false)}
                className="cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium text-[#64748B] hover:text-[#0F172A]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleReportSubmit}
                className="cursor-pointer rounded-md bg-[#DC2626] px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-[#B91C1C]"
              >
                Kirim Laporan
              </button>
            </div>
          </div>
        )}

        {/* Action Feedback */}
        {actionNotice && (
          <div
            role="status"
            className="mt-3 flex items-start gap-2 rounded-[10px] border border-[#D4E3FF] bg-[#EFF5FF] px-3 py-2.5 text-[11.5px] leading-relaxed text-[#1E40AF]"
          >
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{actionNotice}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
