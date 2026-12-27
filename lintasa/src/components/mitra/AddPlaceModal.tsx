"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import {
  CATEGORY_CHOICES,
  PRICE_CHOICES,
  type PartnerPlace,
} from "@/data/partner-places";

interface AddPlaceModalProps {
  open: boolean;
  onClose: () => void;
  onAddPlace: (place: PartnerPlace) => void;
}

export function AddPlaceModal({
  open,
  onClose,
  onAddPlace,
}: AddPlaceModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORY_CHOICES[0]);
  const [priceLabel, setPriceLabel] = useState<PartnerPlace["priceLabel"]>("Rp Rp");
  const [googlePlaceId, setGooglePlaceId] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
      setError("Nama tempat wajib diisi (minimal 3 karakter).");
      return;
    }

    const newPlace: PartnerPlace = {
      id: `mitra-${Date.now()}`,
      name: trimmedName,
      googlePlaceId: googlePlaceId.trim() || "ChIJ_pending",
      category,
      priceLabel,
      rating: 5.0,
      reviewCount: 0,
      status: "Menunggu Verifikasi",
      detailHref: "/detail-tempat",
    };

    onAddPlace(newPlace);
    setName("");
    setCategory(CATEGORY_CHOICES[0]);
    setPriceLabel("Rp Rp");
    setGooglePlaceId("");
    setError(null);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-place-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-[20px] border border-[#E5EBF5] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="add-place-modal-title"
              className="text-[19px] font-bold text-[#0B1220]"
            >
              Tambah Tempat Baru
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#64748B]">
              Tambahkan data tempat mitra Anda ke daftar pratinjau dasbor.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="mitra-place-name"
              className="mb-1.5 block text-[12.5px] font-semibold text-[#334155]"
            >
              Nama Tempat
            </label>
            <input
              id="mitra-place-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (error) setError(null);
              }}
              placeholder="Contoh: Kopi Pagi Dago, Bandung"
              className="h-10 w-full rounded-[10px] border border-[#DCE3F0] bg-[#F6F8FD] px-3.5 text-[13.5px] text-[#0F172A] placeholder:text-[#7E8A9E] focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="mitra-place-category"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#334155]"
              >
                Kategori
              </label>
              <select
                id="mitra-place-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#DCE3F0] bg-[#F6F8FD] px-3 text-[13px] text-[#0F172A] focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
              >
                {CATEGORY_CHOICES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="mitra-place-price"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#334155]"
              >
                Level Harga
              </label>
              <select
                id="mitra-place-price"
                value={priceLabel}
                onChange={(event) =>
                  setPriceLabel(event.target.value as PartnerPlace["priceLabel"])
                }
                className="h-10 w-full rounded-[10px] border border-[#DCE3F0] bg-[#F6F8FD] px-3 text-[13px] text-[#0F172A] focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
              >
                {PRICE_CHOICES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="mitra-place-id"
              className="mb-1.5 block text-[12.5px] font-semibold text-[#334155]"
            >
              Google Place ID (opsional)
            </label>
            <input
              id="mitra-place-id"
              type="text"
              value={googlePlaceId}
              onChange={(event) => setGooglePlaceId(event.target.value)}
              placeholder="Contoh: ChIJx9...88bdg"
              className="h-10 w-full rounded-[10px] border border-[#DCE3F0] bg-[#F6F8FD] px-3.5 text-[13px] font-mono text-[#0F172A] placeholder:font-sans placeholder:text-[#7E8A9E] focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
            />
          </div>

          {error && (
            <p role="alert" className="text-[12px] font-medium text-[#DC2626]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 cursor-pointer rounded-[10px] border border-[#DCE3EF] bg-white px-4 text-[13px] font-semibold text-[#475569] hover:bg-[#F8FAFC]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="h-10 cursor-pointer rounded-[10px] bg-[#2166E8] px-5 text-[13px] font-semibold text-white hover:bg-[#1954C7]"
            >
              Simpan Tempat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
