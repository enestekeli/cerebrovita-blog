import crypto from "node:crypto";

export function generatePlainToken() {
  return crypto.randomBytes(32).toString("hex");
}

export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function normalizeDoctorAccessCode(code: string) {
  return code.trim();
}

export function hashDoctorAccessCode(code: string) {
  return hashToken(normalizeDoctorAccessCode(code));
}

export function buildVerificationUrl(token: string) {
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  return `${baseUrl}/email-dogrula?token=${encodeURIComponent(token)}`;
}

export function buildResetPasswordUrl(token: string) {
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  return `${baseUrl}/sifre-sifirla?token=${encodeURIComponent(token)}`;
}
