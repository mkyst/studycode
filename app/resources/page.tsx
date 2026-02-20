import Link from "next/link";
import { ResourceCard } from "@/components/resource-card";
import { listResources } from "@/lib/db";
import { resourceQuerySchema } from "@/lib/validation";

export default async function ResourcesPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const parsed = resourceQuerySchema.safeParse(rawParams);
  const query = parsed.success ? parsed.data : {};
  const response = await listResources({ page: 1, pageSize: 12, sort: "recommended", ...query });

  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Resource Library</p>
        <h1>资料库</h1>
        <form className="grid cols-3" action="/resources">
          <label>
            关键词
            <input defaultValue={query.q} name="q" placeholder="React / SQL / 算法" />
          </label>
          <label>
            难度
            <select defaultValue={query.difficulty} name="difficulty">
              <option value="">全部</option>
              <option value="beginner">beginner</option>
              <option value="basic">basic</option>
              <option value="intermediate">intermediate</option>
            </select>
          </label>
          <label>
            类型
            <select defaultValue={query.type} name="type">
              <option value="">全部</option>
              <option value="article">article</option>
              <option value="video">video</option>
              <option value="course">course</option>
              <option value="doc">doc</option>
            </select>
          </label>
          <button className="button" type="submit">
            应用筛选
          </button>
        </form>
      </section>

      <section className="filter-row muted">
        <span>
          共 {response.pagination.total} 条 · 第 {response.pagination.page}/{response.pagination.totalPages} 页
        </span>
        <Link href="/legal/sources">查看来源说明</Link>
      </section>

      <section className="grid cols-3 stagger">
        {response.items.map((item) => (
          <ResourceCard key={item.id} item={item} />
        ))}
      </section>
    </div>
  );
}
