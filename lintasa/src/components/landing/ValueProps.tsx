export function ValueProps() {
  const items = [
    {
      title: "Mitra Terverifikasi",
      description: "Informasi akurat langsung dari mitra resmi.",
      iconBg: "bg-[#EBF2FF]",
      iconColor: "text-[#2166E8]",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Ulasan Komunitas Asli",
      description: "Penilaian jujur dan cerita dari pengunjung nyata.",
      iconBg: "bg-[#E7F8EF]",
      iconColor: "text-[#16A34A]",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 9h8" />
          <path d="M8 13h5" />
        </svg>
      ),
    },
    {
      title: "Level Harga Transparan",
      description: "Sesuaikan pilihan tempat dengan anggaran Anda.",
      iconBg: "bg-[#FEF6E6]",
      iconColor: "text-[#D97706]",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="keunggulan"
      className="mx-auto max-w-[1140px] px-4 py-10 sm:px-6 lg:py-12"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3.5 md:justify-center">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${item.iconBg} ${item.iconColor}`}
            >
              {item.icon}
            </div>
            <div>
              <h2 className="text-[14px] font-bold leading-snug text-[#0F172A]">
                {item.title}
              </h2>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[#64748B]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
