"use client";

import { useState, type FormEvent } from "react";
import { Send, Star, ThumbsUp } from "lucide-react";
import type { PlaceReview } from "@/data/place-details";

interface ReviewSectionProps {
  initialReviews: PlaceReview[];
  matchPercent: number;
}

export function ReviewSection({
  initialReviews,
  matchPercent,
}: ReviewSectionProps) {
  const [reviews, setReviews] = useState<PlaceReview[]>(initialReviews);
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const displayedRating = hoverRating || rating;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (rating === 0) {
      setError("Pilih rating bintang terlebih dahulu (1–5 bintang).");
      setSuccessNotice(null);
      return;
    }

    if (comment.trim().length < 5) {
      setError("Tuliskan komentar minimal 5 karakter.");
      setSuccessNotice(null);
      return;
    }

    const newReview: PlaceReview = {
      id: `rev-${Date.now()}`,
      author: "Anda (Tamu)",
      initials: "AT",
      avatarBg: "bg-[#F3E8FF]",
      avatarText: "text-[#6D28D9]",
      role: "Pengunjung Baru",
      date: "Hari ini",
      rating,
      comment: comment.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setRating(0);
    setHoverRating(0);
    setComment("");
    setError(null);
    setSuccessNotice(
      "Ulasan berhasil ditambahkan ke tampilan (simulasi frontend — belum disimpan ke database)."
    );
  }

  return (
    <section
      id="ulasan-pengunjung"
      aria-labelledby="ulasan-title"
      className="scroll-mt-24 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="ulasan-title"
            className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0B1220]"
          >
            Ulasan Pengunjung
          </h2>
          <p className="mt-0.5 text-[13px] text-[#64748B]">
            Pengalaman langsung dari komunitas penjelajah Lintasa ·{" "}
            <strong className="text-[#0F172A]">{reviews.length} ulasan</strong>{" "}
            ditampilkan
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-1.5 text-[12px] font-bold text-[#15803D]">
          <ThumbsUp className="h-3.5 w-3.5" />
          {matchPercent}% Merekomendasikan
        </span>
      </div>

      {/* Add Review Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[20px] border border-[#E7ECF5] bg-white p-5 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[15px] font-bold text-[#0F172A]">
              Bagikan Ulasan Anda
            </h3>
            <p className="text-[12px] text-[#64748B]">
              Pilih bintang sesuai pengalaman kunjungan Anda.
            </p>
          </div>

          {/* Interactive Star Picker */}
          <div
            className="flex items-center gap-1"
            role="radiogroup"
            aria-label="Pilih rating bintang"
          >
            {[1, 2, 3, 4, 5].map((value) => {
              const isFilled = value <= displayedRating;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} bintang`}
                  onClick={() => {
                    setRating(value);
                    if (error) setError(null);
                  }}
                  onMouseEnter={() => setHoverRating(value)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="cursor-pointer rounded-md p-0.5 transition-transform duration-100 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2166E8]/40"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      isFilled
                        ? "fill-[#F59E0B] text-[#F59E0B]"
                        : "fill-transparent text-[#CBD5E1]"
                    }`}
                  />
                </button>
              );
            })}
            {displayedRating > 0 && (
              <span className="ml-1.5 text-[12.5px] font-bold text-[#B45309]">
                {displayedRating}/5
              </span>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="review-comment"
            className="mb-1.5 block text-[12.5px] font-semibold text-[#334155]"
          >
            Komentar
          </label>
          <textarea
            id="review-comment"
            rows={3}
            value={comment}
            onChange={(event) => {
              setComment(event.target.value);
              if (error) setError(null);
              if (successNotice) setSuccessNotice(null);
            }}
            placeholder="Ceritakan suasana, kualitas kopi, makanan, atau kenyamanan tempat ini..."
            className="w-full rounded-[12px] border border-[#DCE3F0] bg-[#F6F8FD] p-3.5 text-[13.5px] text-[#0F172A] placeholder:text-[#7E8A9E] transition-colors focus:border-[#2166E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2166E8]/15"
          />
        </div>

        {error && (
          <p role="alert" className="mt-2 text-[12.5px] font-medium text-[#DC2626]">
            {error}
          </p>
        )}

        {successNotice && (
          <p
            role="status"
            className="mt-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF5] px-3 py-2 text-[12px] font-medium text-[#15803D]"
          >
            {successNotice}
          </p>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] bg-[#2166E8] px-5 text-[13px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(33,102,232,0.35)] transition-all duration-150 hover:bg-[#1954C7] active:scale-[0.98]"
          >
            <Send className="h-3.5 w-3.5" />
            Kirim Ulasan
          </button>
        </div>
      </form>

      {/* Review List */}
      <div className="space-y-3.5">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-[18px] border border-[#E7ECF5] bg-white p-5 shadow-[0_6px_22px_-14px_rgba(15,23,42,0.08)] transition-colors hover:border-[#D4E0F4]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${review.avatarBg} ${review.avatarText}`}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>
                <div>
                  <h3 className="text-[14px] font-bold leading-snug text-[#0F172A]">
                    {review.author}
                  </h3>
                  <p className="text-[12px] text-[#64748B]">
                    {review.role} · {review.date}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-[12px] font-bold text-[#92400E]">
                <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {review.rating.toFixed(1)}
              </div>
            </div>

            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">
              {review.comment}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
