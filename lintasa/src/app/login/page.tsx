import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Masuk | Lintasa",
  description: "Masuk ke akun Lintasa untuk menulis ulasan atau mengelola tempat mitra Anda.",
};

export default function LoginPage() {
  return <AuthCard initialTab="login" />;
}
