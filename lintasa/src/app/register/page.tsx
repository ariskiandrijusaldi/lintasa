import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Daftar Akun | Lintasa",
  description: "Buat akun Lintasa baru untuk menulis ulasan atau mengelola tempat mitra Anda.",
};

export default function RegisterPage() {
  return <AuthCard initialTab="register" />;
}
