import { NextResponse } from "next/server";
import { getRequestUserId } from "@/lib/auth";
import { createSubmission, listSubmissions } from "@/lib/db";
import { submissionSchema } from "@/lib/validation";

function getDomainFromUrl(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export async function GET() {
  const userId = await getRequestUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await listSubmissions(userId);
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const userId = await getRequestUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const sourceDomain = getDomainFromUrl(parsed.data.sourceUrl);
  if (!sourceDomain) {
    return NextResponse.json({ error: "Invalid source url" }, { status: 400 });
  }

  const created = await createSubmission(userId, {
    title: parsed.data.title,
    sourceUrl: parsed.data.sourceUrl,
    sourceDomain,
    summaryText: parsed.data.summaryText,
    tags: parsed.data.tags
  });
  return NextResponse.json(created, { status: 201 });
}
