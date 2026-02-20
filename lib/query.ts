import { ResourceListItem, ResourceQuery } from "@/lib/types";

const difficultyRank: Record<ResourceListItem["difficulty"], number> = {
  beginner: 1,
  basic: 2,
  intermediate: 3
};

export function applyResourceQuery(resources: ResourceListItem[], query: ResourceQuery) {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, query.pageSize ?? 12));

  let filtered = resources.filter((resource) => {
    if (query.q) {
      const key = query.q.toLowerCase();
      const haystack = `${resource.title} ${resource.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(key)) {
        return false;
      }
    }

    if (query.path && !resource.pathSlugs.includes(query.path)) {
      return false;
    }
    if (query.stage && resource.stage !== query.stage) {
      return false;
    }
    if (query.tag && !resource.tags.includes(query.tag)) {
      return false;
    }
    if (query.type && resource.type !== query.type) {
      return false;
    }
    if (query.difficulty && resource.difficulty !== query.difficulty) {
      return false;
    }
    return true;
  });

  if (query.sort === "updatedAt") {
    filtered = [...filtered].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } else if (query.sort === "difficulty") {
    filtered = [...filtered].sort((a, b) => difficultyRank[a.difficulty] - difficultyRank[b.difficulty]);
  } else {
    filtered = [...filtered].sort((a, b) => a.estimatedMinutes - b.estimatedMinutes);
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return {
    items,
    pagination: {
      page,
      pageSize,
      total,
      totalPages
    }
  };
}
