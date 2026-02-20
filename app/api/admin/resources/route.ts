import { NextResponse } from "next/server";
import { createResource } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { adminResourceSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = adminResourceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const created = await createResource(parsed.data);
  return NextResponse.json(created, { status: 201 });
}
