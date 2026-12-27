import { CheckCircle2, Info } from "lucide-react";
import type { PlaceDetailData } from "@/data/place-details";

interface RekomendasiProps {
  place: PlaceDetailData;
}

export function Rekomendasi({ place }: RekomendasiProps) {
  return (
    <section
      id="rekomendasi"
      aria-labelledby="rekomendasi-title"
      className="scroll-mt-24 rounded-[20px] border border-[#D9E4FC] bg-gradient-to-br from-[#EEF4FF] via-[#F3F5FF] to-[#F5F1FF] p-5 shadow-[0_6px_22px_-12px_rgba(33,102,232,0.12)] sm:p-6"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2166E8] text-white shadow-[0_4px_12px_rgba(33,102,232,0.3)]">
          <Info className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <h2
            id="rekomendasi-title"
            className="text-[17px] font-bold leading-snug text-[#0B1220]"
          >
            Kenapa Direkomendasikan
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">
            {place.recommendationSummary}
          </p>

          <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {place.recommendationPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-[12.5px] font-medium text-[#1E3A5F]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2166E8]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
