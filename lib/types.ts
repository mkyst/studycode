export type Role = "user" | "admin";
export type Stage = "beginner" | "basic" | "project";
export type ResourceType = "article" | "video" | "course" | "doc";
export type Difficulty = "beginner" | "basic" | "intermediate";

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
}

export interface PathStage {
  id: string;
  pathId: string;
  stage: Stage;
  orderIndex: number;
}

export interface ResourceListItem {
  id: string;
  title: string;
  sourceUrl: string;
  sourceDomain: string;
  type: ResourceType;
  difficulty: Difficulty;
  language: string;
  estimatedMinutes: number;
  updatedAt: string;
  tags: string[];
  pathSlugs: string[];
  stage: Stage;
}

export interface ResourceDetail extends ResourceListItem {
  summaryText: string;
  cachedBodyMarkdown: string;
  author?: string;
  publishedAt?: string;
}

export interface FavoriteItem {
  userId: string;
  resourceId: string;
  createdAt: string;
}

export interface CrawlJobStatus {
  id: string;
  sourceId: string;
  status: "queued" | "running" | "succeeded" | "failed";
  startedAt?: string;
  finishedAt?: string;
  errorLog?: string;
}

export interface ResourceQuery {
  q?: string;
  path?: string;
  stage?: Stage;
  tag?: string;
  type?: ResourceType;
  difficulty?: Difficulty;
  page?: number;
  pageSize?: number;
  sort?: "recommended" | "updatedAt" | "difficulty";
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface UserSubmission {
  id: string;
  userId: string;
  title: string;
  sourceUrl: string;
  sourceDomain: string;
  summaryText: string;
  tags: string[];
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}
