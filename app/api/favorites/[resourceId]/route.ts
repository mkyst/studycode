import { NextResponse } from "next/server";
import { addFavorite, removeFavorite } from "@/lib/db";
import { getRequestUserId } from "@/lib/auth";

export async function POST(_request: Request, { params }: { params: Promise<{ resourceId: string }> }) {
  const userId = await getRequestUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { resourceId } = await params;
  const result = await addFavorite(userId, resourceId);
  return NextResponse.json(result);
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ resourceId: string }> }) {
  const userId = await getRequestUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { resourceId } = await params;
  const result = await removeFavorite(userId, resourceId);
  return NextResponse.json(result);
}
