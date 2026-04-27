import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { env } from "@/lib/env";

const MAX_PDF_BYTES = 20 * 1024 * 1024; // 20 MB

function parseAllowedBlobUrl(value: string) {
  if (value.length > 2048) return null;

  try {
    const parsed = new URL(value);
    const isVercelBlob =
      parsed.protocol === "https:" &&
      (parsed.hostname === "blob.vercel-storage.com" ||
        parsed.hostname.endsWith(".blob.vercel-storage.com"));
    const isBulletinsPath = parsed.pathname.startsWith("/bulletins/");

    return isVercelBlob && isBulletinsPath ? parsed : null;
  } catch {
    return null;
  }
}

// Private Vercel Blob PDF'lerini sadece üyelere servis eden proxy
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return new NextResponse("Yetkisiz erişim. Lütfen giriş yapın.", { status: 401 });
  }

  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return new NextResponse("Missing url", { status: 400 });
  }

  const blobUrl = parseAllowedBlobUrl(url);
  if (!blobUrl) {
    return new NextResponse("Invalid PDF url", { status: 400 });
  }

  const token = env.blobToken;
  if (!token) {
    return new NextResponse("Blob token eksik", { status: 500 });
  }

  try {
    const res = await fetch(blobUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      return new NextResponse("PDF bulunamadı", { status: 404 });
    }

    const contentType = res.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (contentType !== "application/pdf") {
      return new NextResponse("Invalid file type", { status: 415 });
    }

    const contentLength = Number(res.headers.get("content-length") ?? 0);
    if (contentLength > MAX_PDF_BYTES) {
      return new NextResponse("PDF too large", { status: 413 });
    }

    const buffer = await res.arrayBuffer();
    if (buffer.byteLength > MAX_PDF_BYTES) {
      return new NextResponse("PDF too large", { status: 413 });
    }

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "private, max-age=86400", // Özel içerik, sadece istemcide 1 gün cache'le
      },
    });
  } catch {
    return new NextResponse("PDF yüklenirken bir hata oluştu", { status: 500 });
  }
}
