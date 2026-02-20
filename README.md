# Code Atlas (StudyCode)

学习路径导向的编程资料整合网站（Next.js + Supabase）。

## 已实现范围

- 页面：`/`、`/paths`、`/paths/[slug]`、`/resources`、`/resources/[id]`、`/auth/*`、`/me/favorites`、`/admin/*`、`/legal/*`
- API：
  - `GET /api/resources`
  - `GET /api/resources/:id`
  - `POST /api/favorites/:resourceId`
  - `DELETE /api/favorites/:resourceId`
  - `GET /api/me/favorites`
  - `POST /api/admin/resources`
  - `PATCH /api/admin/resources/:id`
  - `POST /api/admin/crawl/run`
- 数据库：
  - `supabase/migrations/0001_initial.sql`
  - `supabase/seed.sql`
- 测试：
  - `tests/unit/query.test.ts`
  - `tests/e2e/user-flow.spec.ts`

## 启动

```bash
npm install
cp .env.example .env.local
npm run dev
```

打开 `http://localhost:3000`。

## 说明

- 当前实现包含 mock 数据层，便于本地无数据库时直接预览页面与 API。
- 对接 Supabase 时，请将 `lib/db.ts` 的 mock 逻辑替换为实际 SQL/SDK 查询。
- 管理员接口依赖请求头 `x-user-role=admin` 进行演示级鉴权，生产环境应替换为 Supabase Auth + RLS。
