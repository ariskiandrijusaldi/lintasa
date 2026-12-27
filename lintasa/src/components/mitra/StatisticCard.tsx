import type { ReactNode } from "react";

interface StatisticCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  iconBgClass: string;
  iconColorClass: string;
}

export function StatisticCard({
  label,
  value,
  icon,
  iconBgClass,
  iconColorClass,
}: StatisticCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[18px] border border-[#E5EBF5] bg-white p-5 shadow-[0_6px_22px_-14px_rgba(15,23,42,0.08)] transition-colors hover:border-[#D3DDF2]">
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-[#64748B]">{label}</p>
        <p className="mt-1 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#0B1220]">
          {value}
        </p>
      </div>

      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBgClass} ${iconColorClass}`}
        aria-hidden="true"
      >
        {icon}
      </div>
    </div>
  );
}
