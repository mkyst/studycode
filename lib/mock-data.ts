import { LearningPath, ResourceDetail, Stage } from "@/lib/types";

export const learningPaths: LearningPath[] = [
  {
    id: "path-fe",
    slug: "frontend",
    title: "前端开发",
    description: "从 HTML/CSS 到 React/Next.js 的完整入门路线。",
    orderIndex: 1
  },
  {
    id: "path-be",
    slug: "backend",
    title: "后端开发",
    description: "从 API 基础到数据库建模与部署。",
    orderIndex: 2
  },
  {
    id: "path-db",
    slug: "database",
    title: "数据库",
    description: "SQL 基础、索引、事务和性能调优。",
    orderIndex: 3
  }
];

export const resources: ResourceDetail[] = [
  {
    id: "res-1",
    title: "JavaScript 从 0 到 1 学习指南",
    sourceUrl: "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide",
    sourceDomain: "developer.mozilla.org",
    type: "doc",
    difficulty: "beginner",
    language: "zh-CN",
    estimatedMinutes: 45,
    updatedAt: "2026-02-01T10:00:00.000Z",
    tags: ["javascript", "language"],
    pathSlugs: ["frontend"],
    stage: "beginner",
    summaryText: "适合零基础学习 JavaScript 语法、变量、函数和对象等核心概念。",
    cachedBodyMarkdown:
      "## 为什么学 JavaScript\n\nJavaScript 是 Web 开发核心语言。你将从基础语法、数据结构和函数式思维开始，最终能够独立阅读并改写项目代码。",
    author: "MDN Contributors",
    publishedAt: "2025-12-20T00:00:00.000Z"
  },
  {
    id: "res-2",
    title: "Next.js App Router 入门实战",
    sourceUrl: "https://nextjs.org/docs/app/getting-started",
    sourceDomain: "nextjs.org",
    type: "doc",
    difficulty: "basic",
    language: "en",
    estimatedMinutes: 60,
    updatedAt: "2026-01-25T10:00:00.000Z",
    tags: ["nextjs", "react"],
    pathSlugs: ["frontend"],
    stage: "basic",
    summaryText: "理解 Server Components、路由结构和数据获取模式。",
    cachedBodyMarkdown:
      "## App Router 核心\n\n掌握 `layout.tsx`、`page.tsx`、动态路由与服务器端数据获取，建立稳定的前端工程结构。",
    author: "Vercel",
    publishedAt: "2026-01-20T00:00:00.000Z"
  },
  {
    id: "res-3",
    title: "PostgreSQL 索引与查询优化",
    sourceUrl: "https://www.postgresql.org/docs/current/indexes.html",
    sourceDomain: "postgresql.org",
    type: "article",
    difficulty: "intermediate",
    language: "en",
    estimatedMinutes: 55,
    updatedAt: "2026-02-10T10:00:00.000Z",
    tags: ["postgres", "index", "performance"],
    pathSlugs: ["database", "backend"],
    stage: "project",
    summaryText: "理解 B-Tree、Partial Index 与 EXPLAIN 的实践方法。",
    cachedBodyMarkdown:
      "## 索引不是越多越好\n\n先定位慢查询，再为高选择性条件建立索引，结合 `EXPLAIN ANALYZE` 验证优化效果。",
    author: "PostgreSQL Global Dev Group",
    publishedAt: "2026-01-30T00:00:00.000Z"
  }
];

export const stageLabelMap: Record<Stage, string> = {
  beginner: "入门",
  basic: "基础",
  project: "项目实战"
};
