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
  name: "Cerebrovita",
  title: "Cerebrovita | Saglik Profesyonelleri ve Bilincli Gelecek",
  description:
    "Noroloji, beslenme ve bagisiklik odakli bilimsel blog ve doktorlara ozel canli yayin arsivi.",
  locale: "tr_TR",
  email: "info@cerebrovita.com",
  phone: "+90 212 000 00 00",
};
