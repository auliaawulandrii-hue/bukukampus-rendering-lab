import { NextResponse } from "next/server";
import { getProductsWithDelay } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const delay = Number(searchParams.get("delay") || 1200);
  const data = await getProductsWithDelay(Number.isFinite(delay) ? Math.max(0, Math.min(delay, 5000)) : 1200);
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
