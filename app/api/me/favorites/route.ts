import { NextResponse } from "next/server";
import { getFavorites } from "@/lib/db";
import { getRequestUserId } from "@/lib/auth";

export async function GET() {
  const userId = await getRequestUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const favorites = await getFavorites(userId);
  return NextResponse.json({ items: favorites });
}
