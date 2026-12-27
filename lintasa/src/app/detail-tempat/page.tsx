import type { Metadata } from "next";
import { PlaceDetailPageClient } from "@/components/place-detail/PlaceDetailPageClient";
import { DEFAULT_PLACE_ID, PLACE_DETAILS } from "@/data/place-details";

const defaultPlace = PLACE_DETAILS[DEFAULT_PLACE_ID];

export const metadata: Metadata = {
  title: `${defaultPlace.name} | Lintasa`,
  description: defaultPlace.aboutDescription,
};

export default function DetailTempatPage() {
  return <PlaceDetailPageClient place={defaultPlace} />;
}
