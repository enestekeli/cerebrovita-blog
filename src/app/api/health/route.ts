import { NextResponse } from "next/server";
import { prismaAdmin } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    await prismaAdmin.$queryRawUnsafe("SELECT 1");

    return NextResponse.json(
      {
        status: "ok",
        environment: process.env.NODE_ENV ?? "unknown",
        database: "ok",
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Health Check Error]", error);

    return NextResponse.json(
      {
        status: "error",
        environment: process.env.NODE_ENV ?? "unknown",
        database: "error",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
