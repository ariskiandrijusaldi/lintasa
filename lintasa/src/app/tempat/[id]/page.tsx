import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceDetailPageClient } from "@/components/place-detail/PlaceDetailPageClient";
import { getAllPlaceIds, PLACE_DETAILS } from "@/data/place-details";

interface TempatDetailRouteProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllPlaceIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: TempatDetailRouteProps): Promise<Metadata> {
  const { id } = await params;
  const place = PLACE_DETAILS[id];

  if (!place) {
    return {
      title: "Tempat Tidak Ditemukan | Lintasa",
    };
  }

  return {
    title: `${place.name} | Lintasa`,
    description: place.aboutDescription,
  };
}

export default async function TempatDetailPage({
  params,
}: TempatDetailRouteProps) {
  const { id } = await params;
  const place = PLACE_DETAILS[id];

  if (!place) {
    notFound();
  }

  return <PlaceDetailPageClient place={place} />;
}
