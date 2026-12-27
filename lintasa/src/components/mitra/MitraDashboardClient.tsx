"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareText, Star, Store } from "lucide-react";
import {
  INITIAL_PARTNER_PLACES,
  type PartnerPlace,
} from "@/data/partner-places";
import { Navbar } from "./Navbar";
import { DashboardHeader } from "./DashboardHeader";
import { StatisticCard } from "./StatisticCard";
import { PartnerPlaceTable } from "./PartnerPlaceTable";
import { AddPlaceModal } from "./AddPlaceModal";
import { Footer } from "./Footer";

export function MitraDashboardClient() {
  const router = useRouter();
  const [places, setPlaces] = useState<PartnerPlace[]>(INITIAL_PARTNER_PLACES);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const stats = useMemo(() => {
    const count = places.length;
    const totalReviews = places.reduce((acc, item) => acc + item.reviewCount, 0);
    const averageRating =
      count > 0
        ? (
            places.reduce((acc, item) => acc + item.rating, 0) / count
          ).toFixed(2)
        : "0.00";

    return {
      count: count.toString(),
      averageRating,
      totalReviews: totalReviews.toLocaleString("id-ID"),
    };
  }, [places]);

  function handleAddPlace(newPlace: PartnerPlace) {
    setPlaces((prev) => [newPlace, ...prev]);
    setNotice(
      `"${newPlace.name}" berhasil ditambahkan ke daftar pratinjau (simulasi frontend — belum tersimpan ke database).`
    );
  }

  function handleConfirmLogout() {
    setIsLogoutOpen(false);
    router.push("/login");
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F5F6FC] text-[#0F172A]">
      <Navbar onLogoutClick={() => setIsLogoutOpen(true)} />

      <main className="mx-auto w-full max-w-[1200px] flex-1 space-y-6 px-4 py-8 sm:px-6 sm:py-9">
        <DashboardHeader onAddPlaceClick={() => setIsAddModalOpen(true)} />

        {notice && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#D4E3FF] bg-[#EFF5FF] px-4 py-2.5 text-[12.5px] font-medium text-[#1E40AF]"
          >
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="cursor-pointer text-[12px] font-semibold underline hover:text-[#1E3A8A]"
            >
              Tutup
            </button>
          </div>
        )}

        {/* 3 Statistic Cards */}
        <section
          aria-label="Ringkasan statistik mitra"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          <StatisticCard
            label="Tempat Terdaftar"
            value={stats.count}
            icon={<Store className="h-5 w-5" />}
            iconBgClass="bg-[#E8F0FE]"
            iconColorClass="text-[#2166E8]"
          />
          <StatisticCard
            label="Rata-rata Rating"
            value={stats.averageRating}
            icon={<Star className="h-5 w-5 fill-[#D97706] text-[#D97706]" />}
            iconBgClass="bg-[#FEF3C7]"
            iconColorClass="text-[#D97706]"
          />
          <StatisticCard
            label="Total Ulasan Masuk"
            value={stats.totalReviews}
            icon={<MessageSquareText className="h-5 w-5" />}
            iconBgClass="bg-[#E6F7EE]"
            iconColorClass="text-[#15803D]"
          />
        </section>

        {/* Partner Places Table */}
        <PartnerPlaceTable places={places} />
      </main>

      <Footer />

      {/* Add Place Modal */}
      <AddPlaceModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddPlace={handleAddPlace}
      />

      {/* Logout Confirmation Modal */}
      {isLogoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          onClick={() => setIsLogoutOpen(false)}
        >
          <div
            className="w-full max-w-[380px] rounded-[18px] border border-[#E5EBF5] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="logout-confirm-title"
              className="text-[18px] font-bold text-[#0B1220]"
            >
              Konfirmasi Keluar
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#64748B]">
              Apakah Anda yakin ingin keluar dari Dasbor Mitra Lintasa?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsLogoutOpen(false)}
                className="h-10 cursor-pointer rounded-[10px] border border-[#DCE3EF] bg-white px-4 text-[13px] font-semibold text-[#475569] hover:bg-[#F8FAFC]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="h-10 cursor-pointer rounded-[10px] bg-[#2166E8] px-5 text-[13px] font-semibold text-white hover:bg-[#1954C7]"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
