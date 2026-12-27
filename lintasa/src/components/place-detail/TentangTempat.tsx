import { Compass, Sparkles, Trees, Users } from "lucide-react";
import type { PlaceDetailData } from "@/data/place-details";

interface TentangTempatProps {
  place: PlaceDetailData;
}

export function TentangTempat({ place }: TentangTempatProps) {
  const details = [
    {
      label: "Suasana Tempat",
      text: place.atmosphere,
      icon: <Trees className="h-4 w-4 text-[#059669]" />,
      iconBg: "bg-[#ECFDF5]",
    },
    {
      label: "Daya Tarik Utama",
      text: place.highlights,
      icon: <Sparkles className="h-4 w-4 text-[#7C3AED]" />,
      iconBg: "bg-[#F5F3FF]",
    },
    {
      label: "Pengalaman Pengunjung",
      text: place.visitorExperience,
      icon: <Users className="h-4 w-4 text-[#2166E8]" />,
      iconBg: "bg-[#EFF5FF]",
    },
  ];

  return (
    <section
      id="tentang-tempat"
      aria-labelledby="tentang-title"
      className="scroll-mt-24 rounded-[20px] border border-[#E7ECF5] bg-white p-5 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#F1F5FF] text-[#2166E8]">
          <Compass className="h-4 w-4" />
        </span>
        <h2
          id="tentang-title"
          className="text-[19px] font-bold tracking-[-0.015em] text-[#0B1220]"
        >
          Tentang Tempat Ini
        </h2>
      </div>

      <p className="mt-3.5 text-[14px] leading-[1.75] text-[#475569]">
        {place.aboutDescription}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {details.map((item) => (
          <div
            key={item.label}
            className="rounded-[14px] border border-[#EEF1F7] bg-[#FAFBFD] p-4"
          >
            <div
              className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-[9px] ${item.iconBg}`}
            >
              {item.icon}
            </div>
            <h3 className="text-[13px] font-bold text-[#0F172A]">{item.label}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#64748B]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
