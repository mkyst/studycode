import { NextRequest, NextResponse } from "next/server";
import { listResources } from "@/lib/db";
import { resourceQuerySchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const parsed = resourceQuerySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = await listResources(parsed.data);
  return NextResponse.json(data);
}
