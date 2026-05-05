import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_CONTENT_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

function placeholderImageResponse() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img" aria-label="Gorsel yuklenemedi">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ecf6f4"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg)"/>
      <circle cx="600" cy="320" r="72" fill="#0d9488" opacity="0.14"/>
      <path d="M560 342c38-98 117-121 192-108-17 77-74 138-192 108Z" fill="#0d9488" opacity="0.45"/>
      <path d="M442 347c48-75 115-81 174-55-32 60-90 98-174 55Z" fill="#0f766e" opacity="0.34"/>
      <text x="600" y="470" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#0f172a">Bilişsel Rehber</text>
      <text x="600" y="516" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#64748b">Gorsel gecici olarak yuklenemedi</text>
    </svg>
  `.trim();

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function parseAllowedBlobUrl(value: string) {
  if (value.length > 2048) return null;

  try {
    const parsed = new URL(value);
    const isVercelBlob =
      parsed.protocol === "https:" &&
      (parsed.hostname === "blob.vercel-storage.com" ||
        parsed.hostname.endsWith(".blob.vercel-storage.com"));
    const isPostsPath = parsed.pathname.startsWith("/posts/");

    return isVercelBlob && isPostsPath ? parsed : null;
  } catch {
    return null;
  }
}

// Private Vercel Blob görsellerini token ile servis eden proxy.
// Blog'da public erişim için /api/img?url=<encoded-blob-url> kullanılır.
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return new NextResponse("Missing url", { status: 400 });
  }

  const blobUrl = parseAllowedBlobUrl(url);
  if (!blobUrl) {
    return new NextResponse("Invalid image url", { status: 400 });
  }

  const token = env.blobToken;
  if (!token) {
    return placeholderImageResponse();
  }

  try {
    const res = await fetch(blobUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      return placeholderImageResponse();
    }

    const contentType =
      res.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ??
      CONTENT_TYPE_BY_EXT[blobUrl.pathname.match(/\.[a-z0-9]+$/i)?.[0]?.toLowerCase() ?? ""];
    if (!contentType || !ALLOWED_CONTENT_TYPES.has(contentType)) {
      return new NextResponse("Invalid image type", { status: 415 });
    }

    const contentLength = Number(res.headers.get("content-length") ?? 0);
    if (contentLength > MAX_IMAGE_BYTES) {
      return new NextResponse("Image too large", { status: 413 });
    }

    const buffer = await res.arrayBuffer();
    if (buffer.byteLength > MAX_IMAGE_BYTES) {
      return new NextResponse("Image too large", { status: 413 });
    }

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return placeholderImageResponse();
  }
}
