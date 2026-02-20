import { z } from "zod";

export const resourceQuerySchema = z.object({
  q: z.string().min(1).optional(),
  path: z.string().min(1).optional(),
  stage: z.enum(["beginner", "basic", "project"]).optional(),
  tag: z.string().min(1).optional(),
  type: z.enum(["article", "video", "course", "doc"]).optional(),
  difficulty: z.enum(["beginner", "basic", "intermediate"]).optional(),
  page: z.coerce.number().int().positive().optional(),
  pageSize: z.coerce.number().int().positive().max(50).optional(),
  sort: z.enum(["recommended", "updatedAt", "difficulty"]).optional()
});

export const adminResourceSchema = z.object({
  title: z.string().min(4),
  sourceUrl: z.string().url(),
  sourceDomain: z.string().min(2),
  type: z.enum(["article", "video", "course", "doc"]),
  difficulty: z.enum(["beginner", "basic", "intermediate"]),
  language: z.string().min(2),
  estimatedMinutes: z.number().int().positive(),
  summaryText: z.string().min(8),
  cachedBodyMarkdown: z.string().min(8),
  tags: z.array(z.string().min(1)).default([]),
  pathSlugs: z.array(z.string().min(1)).default([]),
  stage: z.enum(["beginner", "basic", "project"])
});

export const submissionSchema = z.object({
  title: z.string().min(4),
  sourceUrl: z.string().url(),
  summaryText: z.string().min(8),
  tags: z.array(z.string().min(1)).default([])
});
