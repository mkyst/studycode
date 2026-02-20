import { learningPaths, resources } from "@/lib/mock-data";
import { applyResourceQuery } from "@/lib/query";
import {
  LearningPath,
  PaginatedResponse,
  ResourceDetail,
  ResourceListItem,
  ResourceQuery,
  UserSubmission
} from "@/lib/types";
import { createServiceClient, hasSupabaseEnv } from "@/lib/supabase";

const mockFavorites = new Map<string, Set<string>>();
const mockSubmissions = new Map<string, UserSubmission[]>();
const crawlJobs: Array<{
  id: string;
  sourceId: string;
  status: "queued" | "running" | "succeeded" | "failed";
  startedAt: string;
  finishedAt?: string;
}> = [];

export async function listLearningPaths(): Promise<LearningPath[]> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { data, error } = await supabase
        .from("learning_paths")
        .select("id,slug,title,description,order_index")
        .order("order_index", { ascending: true });
      if (error) throw error;
      return (
        data?.map((item) => ({
          id: item.id,
          slug: item.slug,
          title: item.title,
          description: item.description,
          orderIndex: item.order_index
        })) ?? []
      );
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  return [...learningPaths].sort((a, b) => a.orderIndex - b.orderIndex);
}

export async function listResources(query: ResourceQuery): Promise<PaginatedResponse<ResourceListItem>> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      let builder = supabase
        .from("resources")
        .select("id,title,source_url,source_domain,type,difficulty,language,estimated_minutes,updated_at", {
          count: "exact"
        })
        .eq("is_active", true);

      if (query.q) builder = builder.ilike("title", `%${query.q}%`);
      if (query.type) builder = builder.eq("type", query.type);
      if (query.difficulty) builder = builder.eq("difficulty", query.difficulty);

      const page = Math.max(1, query.page ?? 1);
      const pageSize = Math.min(50, Math.max(1, query.pageSize ?? 12));
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      if (query.sort === "updatedAt") {
        builder = builder.order("updated_at", { ascending: false });
      } else if (query.sort === "difficulty") {
        builder = builder.order("difficulty", { ascending: true });
      } else {
        builder = builder.order("estimated_minutes", { ascending: true });
      }

      const { data, error, count } = await builder.range(from, to);
      if (error) throw error;

      const items: ResourceListItem[] =
        data?.map((item) => ({
          id: item.id,
          title: item.title,
          sourceUrl: item.source_url,
          sourceDomain: item.source_domain,
          type: item.type,
          difficulty: item.difficulty,
          language: item.language,
          estimatedMinutes: item.estimated_minutes,
          updatedAt: item.updated_at,
          tags: [],
          pathSlugs: [],
          stage: "beginner"
        })) ?? [];

      return {
        items,
        pagination: {
          page,
          pageSize,
          total: count ?? 0,
          totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize))
        }
      };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  return applyResourceQuery(resources, query);
}

export async function getResourceById(id: string): Promise<ResourceDetail | null> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { data: base, error: baseErr } = await supabase
        .from("resources")
        .select(
          "id,title,source_url,source_domain,type,difficulty,language,estimated_minutes,updated_at,author,published_at"
        )
        .eq("id", id)
        .eq("is_active", true)
        .maybeSingle();
      if (baseErr) throw baseErr;
      if (!base) return null;

      const { data: content } = await supabase
        .from("resource_contents")
        .select("summary_text,cached_body_markdown")
        .eq("resource_id", id)
        .maybeSingle();

      return {
        id: base.id,
        title: base.title,
        sourceUrl: base.source_url,
        sourceDomain: base.source_domain,
        type: base.type,
        difficulty: base.difficulty,
        language: base.language,
        estimatedMinutes: base.estimated_minutes,
        updatedAt: base.updated_at,
        tags: [],
        pathSlugs: [],
        stage: "beginner",
        summaryText: content?.summary_text ?? "",
        cachedBodyMarkdown: content?.cached_body_markdown ?? "",
        author: base.author ?? undefined,
        publishedAt: base.published_at ?? undefined
      };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  return resources.find((item) => item.id === id) ?? null;
}

export async function listPathResources(pathSlug: string): Promise<ResourceDetail[]> {
  return resources.filter((item) => item.pathSlugs.includes(pathSlug));
}

export async function addFavorite(userId: string, resourceId: string) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { error } = await supabase.from("favorites").upsert({ user_id: userId, resource_id: resourceId });
      if (error) throw error;
      return { success: true, resourceId };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const bucket = mockFavorites.get(userId) ?? new Set<string>();
  bucket.add(resourceId);
  mockFavorites.set(userId, bucket);
  return { success: true, resourceId };
}

export async function removeFavorite(userId: string, resourceId: string) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", userId)
        .eq("resource_id", resourceId);
      if (error) throw error;
      return { success: true, resourceId };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const bucket = mockFavorites.get(userId);
  bucket?.delete(resourceId);
  return { success: true, resourceId };
}

export async function getFavorites(userId: string) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { data, error } = await supabase
        .from("favorites")
        .select("resource_id, resources(id,title,source_url,source_domain,type,difficulty,language,estimated_minutes,updated_at)")
        .eq("user_id", userId);
      if (error) throw error;
      return (
        data?.flatMap((item) => {
          const base = Array.isArray(item.resources) ? item.resources[0] : item.resources;
          if (!base) return [];
          return [
            {
              id: base.id,
              title: base.title,
              sourceUrl: base.source_url,
              sourceDomain: base.source_domain,
              type: base.type,
              difficulty: base.difficulty,
              language: base.language,
              estimatedMinutes: base.estimated_minutes,
              updatedAt: base.updated_at,
              tags: [],
              pathSlugs: [],
              stage: "beginner",
              summaryText: "",
              cachedBodyMarkdown: ""
            } satisfies ResourceDetail
          ];
        }) ?? []
      );
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const bucket = mockFavorites.get(userId) ?? new Set<string>();
  return resources.filter((item) => bucket.has(item.id));
}

export async function createResource(payload: Omit<ResourceDetail, "id" | "updatedAt">) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { data, error } = await supabase
        .from("resources")
        .insert({
          title: payload.title,
          source_url: payload.sourceUrl,
          source_domain: payload.sourceDomain,
          type: payload.type,
          difficulty: payload.difficulty,
          language: payload.language,
          estimated_minutes: payload.estimatedMinutes,
          author: payload.author ?? null,
          published_at: payload.publishedAt ?? null
        })
        .select("id,title,source_url,source_domain,type,difficulty,language,estimated_minutes,updated_at,author,published_at")
        .single();
      if (error) throw error;
      const { error: contentError } = await supabase.from("resource_contents").insert({
        resource_id: data.id,
        summary_text: payload.summaryText,
        cached_body_markdown: payload.cachedBodyMarkdown
      });
      if (contentError) throw contentError;
      return {
        id: data.id,
        title: data.title,
        sourceUrl: data.source_url,
        sourceDomain: data.source_domain,
        type: data.type,
        difficulty: data.difficulty,
        language: data.language,
        estimatedMinutes: data.estimated_minutes,
        updatedAt: data.updated_at,
        tags: payload.tags,
        pathSlugs: payload.pathSlugs,
        stage: payload.stage,
        summaryText: payload.summaryText,
        cachedBodyMarkdown: payload.cachedBodyMarkdown,
        author: data.author ?? undefined,
        publishedAt: data.published_at ?? undefined
      };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const created: ResourceDetail = {
    ...payload,
    id: `res-${resources.length + 1}`,
    updatedAt: new Date().toISOString()
  };
  resources.unshift(created);
  return created;
}

export async function updateResource(id: string, payload: Partial<ResourceDetail>) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const patch: Record<string, unknown> = {};
      if (payload.title) patch.title = payload.title;
      if (payload.sourceUrl) patch.source_url = payload.sourceUrl;
      if (payload.sourceDomain) patch.source_domain = payload.sourceDomain;
      if (payload.type) patch.type = payload.type;
      if (payload.difficulty) patch.difficulty = payload.difficulty;
      if (payload.language) patch.language = payload.language;
      if (payload.estimatedMinutes) patch.estimated_minutes = payload.estimatedMinutes;
      if (payload.author !== undefined) patch.author = payload.author;
      if (payload.publishedAt !== undefined) patch.published_at = payload.publishedAt;

      const { data, error } = await supabase
        .from("resources")
        .update(patch)
        .eq("id", id)
        .select("id,title,source_url,source_domain,type,difficulty,language,estimated_minutes,updated_at,author,published_at")
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;

      if (payload.summaryText || payload.cachedBodyMarkdown) {
        const { error: contentErr } = await supabase.from("resource_contents").upsert({
          resource_id: id,
          summary_text: payload.summaryText ?? "",
          cached_body_markdown: payload.cachedBodyMarkdown ?? ""
        });
        if (contentErr) throw contentErr;
      }

      return {
        id: data.id,
        title: data.title,
        sourceUrl: data.source_url,
        sourceDomain: data.source_domain,
        type: data.type,
        difficulty: data.difficulty,
        language: data.language,
        estimatedMinutes: data.estimated_minutes,
        updatedAt: data.updated_at,
        tags: payload.tags ?? [],
        pathSlugs: payload.pathSlugs ?? [],
        stage: payload.stage ?? "beginner",
        summaryText: payload.summaryText ?? "",
        cachedBodyMarkdown: payload.cachedBodyMarkdown ?? "",
        author: data.author ?? undefined,
        publishedAt: data.published_at ?? undefined
      };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const index = resources.findIndex((item) => item.id === id);
  if (index < 0) return null;
  resources[index] = {
    ...resources[index],
    ...payload,
    id,
    updatedAt: new Date().toISOString()
  };
  return resources[index];
}

export async function enqueueCrawl(sourceId: string) {
  if (hasSupabaseEnv()) {
    try {
      const supabase = createServiceClient();
      const { data, error } = await supabase
        .from("crawl_jobs")
        .insert({ source_id: sourceId, status: "queued", started_at: new Date().toISOString() })
        .select("id,source_id,status,started_at,finished_at")
        .single();
      if (error) throw error;
      return {
        id: data.id,
        sourceId: data.source_id,
        status: data.status,
        startedAt: data.started_at,
        finishedAt: data.finished_at ?? undefined
      };
    } catch {
      // Fall back to in-memory demo data.
    }
  }
  const job = {
    id: `job-${crawlJobs.length + 1}`,
    sourceId,
    status: "queued" as const,
    startedAt: new Date().toISOString()
  };
  crawlJobs.unshift(job);
  return job;
}

export async function createSubmission(
  userId: string,
  payload: { title: string; sourceUrl: string; sourceDomain: string; summaryText: string; tags: string[] }
) {
  const submission: UserSubmission = {
    id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userId,
    title: payload.title,
    sourceUrl: payload.sourceUrl,
    sourceDomain: payload.sourceDomain,
    summaryText: payload.summaryText,
    tags: payload.tags,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  const existing = mockSubmissions.get(userId) ?? [];
  existing.unshift(submission);
  mockSubmissions.set(userId, existing);
  return submission;
}

export async function listSubmissions(userId: string) {
  return mockSubmissions.get(userId) ?? [];
}
