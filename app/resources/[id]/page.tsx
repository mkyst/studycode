import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/favorite-button";
import { getResourceById } from "@/lib/db";

export default async function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const resource = await getResourceById(id);
  if (!resource) notFound();

  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">{resource.type}</p>
        <h1>{resource.title}</h1>
        <p className="muted">
          {resource.sourceDomain} · {resource.difficulty} · {resource.estimatedMinutes} 分钟
        </p>
        <div className="filter-row">
          <FavoriteButton resourceId={resource.id} />
          <a className="button" href={resource.sourceUrl} rel="noreferrer" target="_blank">
            访问原文
          </a>
        </div>
      </section>

      <section className="card">
        <h2>摘要</h2>
        <p>{resource.summaryText}</p>
      </section>

      <section className="card">
        <h2>缓存正文（节选）</h2>
        <p>{resource.cachedBodyMarkdown}</p>
      </section>

      <section className="card">
        <h3>合规信息</h3>
        <p className="muted">本站展示部分缓存正文，完整内容请访问原站。若有版权问题可提交下架请求。</p>
        <Link className="button" href="/legal/removal">
          提交下架请求
        </Link>
      </section>
    </div>
  );
}
