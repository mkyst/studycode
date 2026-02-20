import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { enqueueCrawl } from "@/lib/db";

const schema = z.object({
  sourceId: z.string().min(1)
});

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const job = await enqueueCrawl(parsed.data.sourceId);
  return NextResponse.json(job, { status: 202 });
}
