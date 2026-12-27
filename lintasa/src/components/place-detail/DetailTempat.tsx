import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  Car,
  Clock,
  Coffee,
  Compass,
  MapPin,
  Mountain,
  Navigation,
  Plug,
  Star,
  Utensils,
  Wifi,
} from "lucide-react";
import type { PlaceDetailData, PlaceFacility } from "@/data/place-details";

interface DetailTempatProps {
  place: PlaceDetailData;
}

function FacilityIcon({ type }: { type: PlaceFacility["icon"] }) {
  const className = "h-3.5 w-3.5 text-[#2166E8]";
  switch (type) {
    case "wifi":
      return <Wifi className={className} />;
    case "mountain":
      return <Mountain className={className} />;
    case "plug":
      return <Plug className={className} />;
    case "parking":
      return <Car className={className} />;
    case "camera":
      return <Camera className={className} />;
    case "coffee":
      return <Coffee className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "utensils":
      return <Utensils className={className} />;
  }
}

export function DetailTempat({ place }: DetailTempatProps) {
  return (
    <section aria-label="Informasi utama tempat" className="space-y-5">
      {/* Breadcrumb Bar (Visible on mobile/tablet as well) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-semibold text-[#2166E8] transition-colors hover:text-[#1954C7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Beranda
        </Link>

        <nav aria-label="Breadcrumb" className="text-[#64748B]">
          <span>{place.categoryLabel}</span>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">
            {place.breadcrumbLocation}
          </span>
        </nav>
      </div>

      {/* Hero Photo */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[#E6ECF5] bg-[#E8EEF8] shadow-[0_12px_34px_-14px_rgba(15,23,42,0.14)]">
        <Image
          src={place.image}
          alt={place.imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />

        {place.isPartner && (
          <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11.5px] font-bold text-[#1E3A8A] shadow-[0_4px_12px_rgba(15,23,42,0.14)] backdrop-blur-sm">
            <BadgeCheck className="h-3.5 w-3.5 text-[#2166E8]" />
            Mitra Terverifikasi
          </div>
        )}
      </div>

      {/* Main Details Card */}
      <div className="rounded-[20px] border border-[#E7ECF5] bg-white p-5 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] sm:p-6">
        {/* Top Meta Pills */}
        <div className="flex flex-wrap items-center gap-2.5 text-[11.5px]">
          <span className="rounded-full bg-[#EFF5FF] px-3 py-1 font-semibold text-[#2166E8]">
            {place.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-3 py-1 font-semibold text-[#059669]">
            <Clock className="h-3 w-3" />
            {place.openHours}
          </span>
          <span className="text-[#7E8A9E]">{place.updatedAt}</span>
        </div>

        {/* Title */}
        <h1 className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] sm:text-[32px]">
          {place.name}
        </h1>

        {/* Distance & Address */}
        <div className="mt-2.5 flex flex-col gap-1.5 text-[13px] text-[#475569] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#2166E8]">
            <Navigation className="h-3.5 w-3.5 shrink-0" />
            {place.distanceText}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#64748B]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
            {place.address}
          </span>
        </div>

        {/* Dual Rating Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Google Rating */}
          <div className="flex items-center justify-between rounded-[14px] border border-[#F5E8C7] bg-[#FFFBEB] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-[11.5px] font-semibold text-[#92400E]">
                  Rating Google
                </p>
                <p className="text-[11.5px] text-[#B45309]">
                  {place.googleReviewCount.toLocaleString("id-ID")} ulasan terverifikasi
                </p>
              </div>
            </div>
            <span className="text-[22px] font-extrabold text-[#0B1220]">
              {place.googleRating.toFixed(1)}
            </span>
          </div>

          {/* Lintasa Rating */}
          <div className="flex items-center justify-between rounded-[14px] border border-[#D4E3FF] bg-[#F2F7FF] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2166E8] text-white">
                <BadgeCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11.5px] font-semibold text-[#1E3A8A]">
                  Catatan Lintasa
                </p>
                <p className="text-[11.5px] text-[#3B82F6]">
                  {place.lintasaMatchPercent}% cocok · {place.lintasaReviewCount} ulasan
                </p>
              </div>
            </div>
            <span className="text-[22px] font-extrabold text-[#2166E8]">
              {place.lintasaRating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Facility Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {place.facilities.map((facility) => (
            <span
              key={facility.label}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E5EBF5] bg-[#F8FAFD] px-3 py-2 text-[12px] font-medium text-[#334155] transition-colors hover:border-[#C7D7FE] hover:bg-[#F2F7FF]"
            >
              <FacilityIcon type={facility.icon} />
              {facility.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
