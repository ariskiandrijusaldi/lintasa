interface PageHeaderProps {
  totalPlaces: number;
}

export function PageHeader({ totalPlaces }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2166E8]">
          Sumatera Barat – Peta &amp; Direktori
        </p>
        <h1 className="mt-1 text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] sm:text-[32px]">
          Jelajah Tempat
        </h1>
      </div>

      <p className="text-[13px] font-medium text-[#64748B]">
        Menampilkan <strong className="text-[#0F172A]">{totalPlaces}</strong>{" "}
        tempat terkurasi
      </p>
    </div>
  );
}
