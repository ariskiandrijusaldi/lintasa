"use client";

import Link from "next/link";
import { useState } from "react";
import type { AuthTab } from "@/lib/auth-validation";
import { AuthTabs } from "./AuthTabs";
import { LintasaLogo } from "./LintasaLogo";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

interface AuthCardProps {
  initialTab?: AuthTab;
}

const TAB_COPY: Record<AuthTab, { title: string; description: string }> = {
  login: {
    title: "Selamat Datang Kembali",
    description: "Masuk untuk menulis ulasan atau mengelola tempat mitra Anda.",
  },
  register: {
    title: "Buat Akun Baru",
    description: "Daftar untuk menulis ulasan atau mengelola tempat mitra Anda.",
  },
};

export function AuthCard({ initialTab = "login" }: AuthCardProps) {
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);
  const copy = TAB_COPY[activeTab];

  function handleTabChange(nextTab: AuthTab) {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      const nextPath = nextTab === "login" ? "/login" : "/register";
      window.history.replaceState(null, "", nextPath);
    }
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F5F6FC] px-4 py-10 font-sans text-[#0F172A] sm:px-6 sm:py-12">
      <div className="mb-7 flex justify-center sm:mb-8">
        <LintasaLogo />
      </div>

      <section
        aria-label={activeTab === "login" ? "Halaman Masuk Lintasa" : "Halaman Daftar Akun Lintasa"}
        className="w-full max-w-[420px] rounded-[22px] border border-[#EEF0F8] bg-white p-6 shadow-[0_14px_40px_-12px_rgba(30,58,138,0.08),0_4px_12px_-2px_rgba(15,23,42,0.04)] sm:p-8"
      >
        <AuthTabs activeTab={activeTab} onChange={handleTabChange} />

        <div className="mt-7">
          <h1 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0B1220] sm:text-[23px]">
            {copy.title}
          </h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#5B6472]">
            {copy.description}
          </p>
        </div>

        <div
          id={`auth-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`auth-tab-${activeTab}`}
          className="mt-6"
        >
          {activeTab === "login" ? <LoginForm /> : <RegisterForm />}
        </div>

        <div className="mt-6 border-t border-[#EEF1F7] pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center text-[13px] font-semibold text-[#0D64F6] transition-colors hover:text-[#0A54D1] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D64F6]/35 rounded-md px-2 py-0.5"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </section>
    </main>
  );
}
