export function getSiteUrl() {
  return (process.env.NEXTAUTH_URL ?? "http://localhost:3000")
    .trim()
    .replace(/\/+$/, "");
}

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export const siteConfig = {
  name: "Bilişsel Rehber",
  title: "Bilişsel Rehber | Sağlık Profesyonelleri ve Bilinçli Gelecek",
  description:
    "Nöroloji, beslenme ve bağışıklık odaklı bilimsel blog ve doktorlara özel canlı yayın arşivi.",
  locale: "tr_TR",
  email: "info@bilisselrehber.com",
  phone: "+90 212 000 00 00",
};
