"use client";

import { useState, type FormEvent } from "react";
import { AuthInput } from "./AuthInput";
import {
  validateRegisterForm,
  type RegisterValues,
  type ValidationErrors,
} from "@/lib/auth-validation";

const INITIAL_VALUES: RegisterValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm() {
  const [values, setValues] = useState<RegisterValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ValidationErrors<RegisterValues>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleChange(field: keyof RegisterValues, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (feedback) {
      setFeedback(null);
    }
    if (hasSubmitted) {
      setErrors(validateRegisterForm(nextValues));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);

    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setFeedback(null);
      return;
    }

    setFeedback(
      `Data pendaftaran untuk ${values.fullName.trim()} (${values.email.trim()}) lolos validasi. Autentikasi backend belum terhubung sehingga akun belum dibuat.`
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AuthInput
        id="register-full-name"
        name="fullName"
        label="Nama Lengkap"
        type="text"
        autoComplete="name"
        placeholder="Masukkan nama lengkap"
        value={values.fullName}
        onChange={(event) => handleChange("fullName", event.target.value)}
        error={errors.fullName}
      />

      <AuthInput
        id="register-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="nama@email.com"
        value={values.email}
        onChange={(event) => handleChange("email", event.target.value)}
        error={errors.email}
      />

      <AuthInput
        id="register-password"
        name="password"
        label="Kata Sandi"
        type="password"
        autoComplete="new-password"
        placeholder="Minimal 6 karakter"
        value={values.password}
        onChange={(event) => handleChange("password", event.target.value)}
        error={errors.password}
      />

      <AuthInput
        id="register-confirm-password"
        name="confirmPassword"
        label="Konfirmasi Kata Sandi"
        type="password"
        autoComplete="new-password"
        placeholder="Ulangi kata sandi"
        value={values.confirmPassword}
        onChange={(event) => handleChange("confirmPassword", event.target.value)}
        error={errors.confirmPassword}
      />

      {feedback && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#1E40AF]"
        >
          {feedback}
        </div>
      )}

      <div className="pt-1.5">
        <button
          type="submit"
          className="h-[46px] w-full cursor-pointer rounded-[10px] bg-[#0D64F6] text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(13,100,246,0.2)] transition-all duration-150 ease-out hover:bg-[#0A54D1] hover:shadow-[0_6px_16px_-4px_rgba(13,100,246,0.45)] active:scale-[0.99] active:bg-[#0847B3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D64F6]/40 focus-visible:ring-offset-2"
        >
          Daftar Akun
        </button>
      </div>
    </form>
  );
}
