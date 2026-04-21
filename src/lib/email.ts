import { Resend } from "resend";
import { env } from "@/lib/env";

const sender = process.env.RESEND_FROM_EMAIL ?? "Cerebrovita <onboarding@resend.dev>";
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

async function deliverEmail(subject: string, html: string, to: string) {
  if (!resend) {
    if (env.isStrictProduction) {
      throw new Error("[Mail Error] Resend is not configured in production.");
    }
    console.warn(`[Mail Disabled] ${subject} -> ${to}`);
    console.warn(html);
    return;
  }

  await resend.emails.send({
    from: sender,
    to,
    subject,
    html,
  });
}

export async function sendVerificationEmail(params: { email: string; name: string; verificationUrl: string }) {
  await deliverEmail(
    "Cerebrovita hesabınızı doğrulayın",
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Merhaba ${params.name},</h2>
        <p>Cerebrovita hesabınızı aktif etmek için aşağıdaki bağlantıya tıklayın:</p>
        <p><a href="${params.verificationUrl}">${params.verificationUrl}</a></p>
        <p>Bu bağlantı 24 saat boyunca geçerlidir.</p>
      </div>
    `,
    params.email,
  );
}

export async function sendContactEmail(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  await deliverEmail(
    `[İletişim] ${params.subject}`,
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Yeni iletişim formu mesajı</h2>
        <p><strong>Ad Soyad:</strong> ${params.name}</p>
        <p><strong>E-posta:</strong> ${params.email}</p>
        <p><strong>Konu:</strong> ${params.subject}</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0" />
        <p style="white-space:pre-wrap">${params.message}</p>
      </div>
    `,
    env.resendFromEmail ?? "info@cerebrovita.com",
  );
}

export async function sendPasswordResetEmail(params: { email: string; name: string; resetUrl: string }) {
  await deliverEmail(
    "Cerebrovita şifre sıfırlama bağlantınız",
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Merhaba ${params.name},</h2>
        <p>Şifrenizi sıfırlamak için aşağıdaki bağlantıyı kullanın:</p>
        <p><a href="${params.resetUrl}">${params.resetUrl}</a></p>
        <p>Bu bağlantı 2 saat boyunca geçerlidir.</p>
      </div>
    `,
    params.email,
  );
}
