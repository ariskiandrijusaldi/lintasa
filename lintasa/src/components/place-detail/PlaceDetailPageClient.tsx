import type { PlaceDetailData } from "@/data/place-details";
import { Navbar } from "./Navbar";
import { DetailTempat } from "./DetailTempat";
import { SidebarInfo } from "./SidebarInfo";
import { Rekomendasi } from "./Rekomendasi";
import { TentangTempat } from "./TentangTempat";
import { ReviewSection } from "./ReviewSection";
import { Footer } from "./Footer";

interface PlaceDetailPageClientProps {
  place: PlaceDetailData;
}

export function PlaceDetailPageClient({ place }: PlaceDetailPageClientProps) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4F6FC] text-[#0F172A]">
      <Navbar />

      <main className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
          {/* Left Main Content */}
          <div className="space-y-6 lg:col-span-8">
            <DetailTempat place={place} />
            <Rekomendasi place={place} />
            <TentangTempat place={place} />
            <ReviewSection
              initialReviews={place.initialReviews}
              matchPercent={place.lintasaMatchPercent}
            />
          </div>

          {/* Right Sidebar Info */}
          <div className="lg:col-span-4 lg:pt-8">
            <SidebarInfo place={place} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
