import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "PDF dosyası bulunamadı." }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json(
      { error: "Sadece PDF dosyası yükleyebilirsiniz." },
      { status: 400 },
    );
  }

  const maxSize = 20 * 1024 * 1024; // 20 MB for PDF
  if (file.size > maxSize) {
    return NextResponse.json({ error: "PDF boyutu 20 MB'ı aşamaz." }, { status: 400 });
  }

  const filename = `bulletins/${Date.now()}-${Math.random().toString(36).slice(2)}.pdf`;

  try {
    const blob = await put(filename, file, { access: "private" });
    const proxyUrl = `/api/pdf?url=${encodeURIComponent(blob.url)}`;
    return NextResponse.json({ url: proxyUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Blob hatası: ${message}` }, { status: 500 });
  }
}
