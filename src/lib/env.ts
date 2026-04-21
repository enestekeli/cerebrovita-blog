const requiredEnvKeys = ["DATABASE_URL", "NEXTAUTH_SECRET", "NEXTAUTH_URL"] as const;

for (const key of requiredEnvKeys) {
  if (!process.env[key]) {
    throw new Error(`[Startup Error] Missing environment variable: ${key}`);
  }
}

const isProduction = process.env.NODE_ENV === "production";
const isStrictProduction = isProduction && process.env.VERCEL_ENV === "production";
const adminAccessCode = process.env.ADMIN_ACCESS_CODE ?? "0101010";
const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail = process.env.RESEND_FROM_EMAIL;
const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

if (isStrictProduction && adminAccessCode === "0101010") {
  throw new Error(
    "[Startup Error] ADMIN_ACCESS_CODE is using the insecure default value '0101010'. " +
      "Set a strong, unique value in your production environment variables."
  );
}

if (isStrictProduction) {
  const strictProductionEnv = [
    ["UPSTASH_REDIS_REST_URL", upstashUrl],
    ["UPSTASH_REDIS_REST_TOKEN", upstashToken],
    ["RESEND_API_KEY", resendApiKey],
    ["RESEND_FROM_EMAIL", resendFromEmail],
  ] as const;

  for (const [key, value] of strictProductionEnv) {
    if (!value) {
      throw new Error(`[Startup Error] Missing production environment variable: ${key}`);
    }
  }
}

export const env = {
  databaseUrl: process.env.DATABASE_URL!,
  nextAuthSecret: process.env.NEXTAUTH_SECRET!,
  nextAuthUrl: process.env.NEXTAUTH_URL!,
  upstashUrl,
  upstashToken,
  resendApiKey,
  resendFromEmail,
  blobToken,
  adminAccessCode,
  isProduction,
  isStrictProduction,
};
