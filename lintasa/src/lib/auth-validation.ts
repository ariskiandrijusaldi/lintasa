export type AuthTab = "login" | "register";

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export type ValidationErrors<T extends object> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateLoginForm(values: LoginValues): ValidationErrors<LoginValues> {
  const errors: ValidationErrors<LoginValues> = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Email wajib diisi.";
  } else if (!isValidEmail(email)) {
    errors.email = "Format email tidak valid. Contoh: nama@email.com";
  }

  if (!values.password) {
    errors.password = "Kata sandi wajib diisi.";
  }

  return errors;
}

export function validateRegisterForm(values: RegisterValues): ValidationErrors<RegisterValues> {
  const errors: ValidationErrors<RegisterValues> = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = "Nama lengkap wajib diisi.";
  } else if (fullName.length < 2) {
    errors.fullName = "Nama lengkap minimal 2 karakter.";
  }

  if (!email) {
    errors.email = "Email wajib diisi.";
  } else if (!isValidEmail(email)) {
    errors.email = "Format email tidak valid. Contoh: nama@email.com";
  }

  if (!values.password) {
    errors.password = "Kata sandi wajib diisi.";
  } else if (values.password.length < 6) {
    errors.password = "Kata sandi minimal 6 karakter.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Konfirmasi kata sandi wajib diisi.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Konfirmasi kata sandi tidak cocok.";
  }

  return errors;
}
