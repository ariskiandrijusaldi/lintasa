"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail } from "@/lib/auth-validation";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Email wajib diisi terlebih dahulu.");
      setSuccessMessage(null);
      return;
    }

    if (!isValidEmail(trimmed)) {
      setError("Format email tidak valid. Contoh: nama@email.com");
      setSuccessMessage(null);
      return;
    }

    setError(null);
    setSuccessMessage(
      `Terima kasih! Email ${trimmed} berhasil dicatat (simulasi frontend — integrasi backend berlangganan belum tersedia).`
    );
    setEmail("");
  }

  return (
    <section
      id="tentang"
      className="mx-auto max-w-[1220px] px-3 pb-12 pt-4 sm:px-6 sm:pb-14"
    >
      <div className="rounded-[22px] bg-[#2166E8] px-6 py-9 text-white shadow-[0_18px_40px_-16px_rgba(33,102,232,0.55)] sm:px-10 sm:py-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Copy */}
          <div className="flex max-w-[500px] items-start gap-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white/16 text-white ring-1 ring-white/25"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </div>
            <div>
              <h2 className="text-[20px] font-bold leading-snug tracking-[-0.015em] sm:text-[22px]">
                Dapatkan Rekomendasi Tempat Pilihan
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-blue-100 sm:text-[13.5px]">
                Daftarkan emailmu untuk kami berikan tempat liburan, kuliner
                terbaik minggu ini, dan info mitra terpercaya di kota Anda.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-[440px] lg:shrink-0"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email untuk berlangganan rekomendasi tempat
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(null);
                  if (successMessage) setSuccessMessage(null);
                }}
                placeholder="Masukkan email Anda"
                className="h-11 flex-1 rounded-[10px] border border-white/25 bg-white/15 px-4 text-[13.5px] text-white placeholder:text-blue-100 transition-all duration-150 hover:bg-white/20 focus:border-white focus:bg-white/22 focus:outline-none focus:ring-2 focus:ring-white/35"
              />
              <button
                type="submit"
                className="h-11 shrink-0 cursor-pointer rounded-[10px] bg-white px-5 text-[13.5px] font-bold text-[#2166E8] shadow-[0_4px_12px_rgba(15,23,42,0.12)] transition-all duration-150 hover:bg-[#F1F5FF] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2166E8]"
              >
                Berlangganan
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-2 text-[12px] font-medium text-[#FEE2E2]"
              >
                {error}
              </p>
            )}

            {successMessage && (
              <p
                role="status"
                className="mt-2 rounded-lg bg-white/15 px-3 py-2 text-[12px] font-medium leading-relaxed text-white ring-1 ring-white/20"
              >
                {successMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
