import { Resend } from "resend";
import { env } from "@/lib/env";
import { escapeHtml } from "@/lib/utils";

const sender = env.resendFromEmail ?? "Bilissel Rehber <onboarding@resend.dev>";
const resend = env.resendApiKey ? new Resend(env.resendApiKey) : null;

async function deliverEmail(subject: string, html: string, to: string) {
  const apiKeyStatus = env.resendApiKey ? `Yüklü (${env.resendApiKey.substring(0, 5)}...)` : "Eksik!";
  const fromStatus = env.resendFromEmail ? env.resendFromEmail : "Eksik (Varsayılan onboarding kullanılacak)";
  
  console.log(`[Mail Debug] API Key: ${apiKeyStatus}`);
  console.log(`[Mail Debug] From: ${fromStatus}`);
  console.log(`[Mail Attempt] Sending email to: ${to}, Subject: ${subject}`);
  
  if (!resend) {
    if (env.isStrictProduction) {
      throw new Error("[Mail Error] Resend is not configured in production.");
    }
    console.warn(`[Mail Disabled - Dev Mode] Terminale bak kanka, mail buraya düşüyor:
Subject: ${subject}
To: ${to}
Content: ${html.substring(0, 200)}...`);
    return;
  }

  try {
    const { data, error } = await resend.emails.send({
      from: sender,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("[Mail Error] Resend API hatası verdi kanka! Detay:", JSON.stringify(error, null, 2));
      return;
    }
    console.log("[Mail Success] Mail başarıyla gönderildi, Resend ID:", data?.id);
  } catch (err) {
    console.error("[Mail Error] Beklenmedik bir hata oluştu kanka:", err);
  }
}

export async function sendVerificationEmail(params: {
  email: string;
  name: string;
  verificationUrl: string;
}) {
  const name = escapeHtml(params.name);
  const verificationUrl = escapeHtml(params.verificationUrl);

  await deliverEmail(
    "Bilişsel Rehber hesabınızı doğrulayın",
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Merhaba ${name},</h2>
        <p>Bilişsel Rehber hesabınızı aktif etmek için aşağıdaki bağlantıya tıklayın:</p>
        <p><a href="${verificationUrl}">${verificationUrl}</a></p>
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
  const name = escapeHtml(params.name);
  const email = escapeHtml(params.email);
  const subject = escapeHtml(params.subject);
  const message = escapeHtml(params.message);

  await deliverEmail(
    `[İletişim] ${params.subject}`,
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Yeni iletişim formu mesajı</h2>
        <p><strong>Ad Soyad:</strong> ${name}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Konu:</strong> ${subject}</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0" />
        <p style="white-space:pre-wrap">${message}</p>
      </div>
    `,
    env.resendFromEmail ?? "info@bilisselrehber.com",
  );
}

export async function sendNewsletterConfirmationEmail(email: string) {
  const adminEmail = env.resendFromEmail ?? "info@bilisselrehber.com";
  const escapedEmail = escapeHtml(email);

  await Promise.all([
    deliverEmail(
      "Bilişsel Rehber bültenine hoş geldiniz!",
      `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
          <h2 style="margin-bottom:12px">Bültenimize kaydoldunuz!</h2>
          <p>Merhaba,</p>
          <p>Bilişsel Rehber bültenine başarıyla kayıt oldunuz. Beyin sağlığı, beslenme ve yaşam kalitesi üzerine bilimsel içerikleri doğrudan e-posta kutunuzda bulacaksınız.</p>
          <p style="margin-top:24px;font-size:12px;color:#6b7280">Abonelikten çıkmak istiyorsanız bu e-postayı yanıtlayabilirsiniz.</p>
        </div>
      `,
      email,
    ),
    deliverEmail(
      `[Bülten] Yeni abone: ${email}`,
      `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
          <p><strong>${escapedEmail}</strong> bültene abone oldu.</p>
        </div>
      `,
      adminEmail,
    ),
  ]);
}

export async function sendPasswordResetEmail(params: {
  email: string;
  name: string;
  resetUrl: string;
}) {
  const name = escapeHtml(params.name);
  const resetUrl = escapeHtml(params.resetUrl);

  await deliverEmail(
    "Bilişsel Rehber şifre sıfırlama bağlantınız",
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">
        <h2 style="margin-bottom:12px">Merhaba ${name},</h2>
        <p>Şifrenizi sıfırlamak için aşağıdaki bağlantıyı kullanın:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>Bu bağlantı 2 saat boyunca geçerlidir.</p>
      </div>
    `,
    params.email,
  );
}
