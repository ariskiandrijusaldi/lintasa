import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import type { PartnerPlace } from "@/data/partner-places";

interface PartnerPlaceTableProps {
  places: PartnerPlace[];
}

function getPriceColorClass(priceLabel: PartnerPlace["priceLabel"]): string {
  switch (priceLabel) {
    case "Rp":
      return "text-[#15803D]";
    case "Rp Rp":
      return "text-[#2166E8]";
    case "Rp Rp Rp":
      return "text-[#B45309]";
  }
}

export function PartnerPlaceTable({ places }: PartnerPlaceTableProps) {
  return (
    <section
      aria-labelledby="partner-table-title"
      className="overflow-hidden rounded-[20px] border border-[#E5EBF5] bg-white shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)]"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-1 border-b border-[#EEF1F7] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h2
          id="partner-table-title"
          className="text-[17px] font-bold text-[#0B1220]"
        >
          Daftar Tempat Mitra
        </h2>
        <p className="text-[12px] font-medium text-[#64748B]">
          Sinkron dengan Google Place ID
        </p>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="bg-[#F1F3FC] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#475569]">
              <th className="px-6 py-3.5">Nama Tempat</th>
              <th className="px-4 py-3.5">Kategori</th>
              <th className="px-4 py-3.5">Level Harga</th>
              <th className="px-4 py-3.5">Rating &amp; Ulasan</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-6 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EEF1F7] text-[13.5px]">
            {places.map((place) => (
              <tr
                key={place.id}
                className="transition-colors hover:bg-[#F8FAFE]"
              >
                <td className="px-6 py-4">
                  <p className="font-bold text-[#0B1220]">{place.name}</p>
                  <p className="mt-0.5 text-[11.5px] font-mono text-[#7E8A9E]">
                    {place.googlePlaceId}
                  </p>
                </td>

                <td className="px-4 py-4 font-medium text-[#475569]">
                  {place.category}
                </td>

                <td
                  className={`px-4 py-4 font-bold ${getPriceColorClass(
                    place.priceLabel
                  )}`}
                >
                  {place.priceLabel}
                </td>

                <td className="px-4 py-4 font-medium text-[#334155]">
                  <span className="font-bold text-[#0F172A]">
                    {place.rating.toFixed(1)}
                  </span>{" "}
                  <span className="text-[#64748B]">
                    ({place.reviewCount.toLocaleString("id-ID")})
                  </span>
                </td>

                <td className="px-4 py-4">
                  {place.status === "Mitra Aktif" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F7EE] px-2.5 py-1 text-[11.5px] font-semibold text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mitra Aktif
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#B45309]">
                      <Clock className="h-3.5 w-3.5" />
                      Menunggu Verifikasi
                    </span>
                  )}
                </td>

                <td className="px-6 py-4 text-right">
                  <Link
                    href={place.detailHref}
                    className="inline-flex items-center rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-[#2166E8] transition-colors hover:bg-[#EFF5FF] hover:text-[#1954C7]"
                  >
                    Lihat Halaman
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
