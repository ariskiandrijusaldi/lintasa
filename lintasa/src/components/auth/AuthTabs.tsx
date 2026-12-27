"use client";

import type { AuthTab } from "@/lib/auth-validation";

interface AuthTabsProps {
  activeTab: AuthTab;
  onChange: (tab: AuthTab) => void;
}

const TAB_ITEMS: { key: AuthTab; label: string }[] = [
  { key: "login", label: "Masuk" },
  { key: "register", label: "Daftar Akun" },
];

export function AuthTabs({ activeTab, onChange }: AuthTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Pilih mode autentikasi"
      className="grid grid-cols-2 rounded-[12px] bg-[#F1F3FC] p-1"
    >
      {TAB_ITEMS.map((item) => {
        const isActive = activeTab === item.key;

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            id={`auth-tab-${item.key}`}
            aria-selected={isActive}
            aria-controls={`auth-panel-${item.key}`}
            onClick={() => onChange(item.key)}
            className={[
              "cursor-pointer rounded-[9px] py-2.5 text-center text-[13.5px] font-semibold leading-none transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D64F6]/35",
              isActive
                ? "bg-white text-[#0D64F6] shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                : "bg-transparent text-[#334155] hover:text-[#0F172A]",
            ].join(" ")}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
