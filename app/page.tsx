import Link from "next/link";
import { PathCard } from "@/components/path-card";
import { ResourceCard } from "@/components/resource-card";
import { listLearningPaths, listResources } from "@/lib/db";

export default async function HomePage() {
  const [paths, resources] = await Promise.all([
    listLearningPaths(),
    listResources({ page: 1, pageSize: 6, sort: "recommended" })
  ]);

  return (
    <div className="page-wrap grid">
      <section className="hero">
        <article className="panel">
          <p className="kicker">Code Atlas</p>
          <h1>3 分钟找到下一条正确学习资料</h1>
          <p className="muted">
            面向零基础到初级开发者。按学习路径和阶段组织资料，收藏后可形成你的学习队列。
          </p>
          <div className="filter-row">
            <Link className="button" href="/paths">
              浏览路径
            </Link>
            <Link className="button" href="/resources">
              打开资料库
            </Link>
          </div>
        </article>
        <aside className="panel">
          <p className="kicker">目标</p>
          <h3>学习路径优先</h3>
          <p className="muted">先明确阶段，再选资料，减少“收藏很多但学不完”的情况。</p>
        </aside>
      </section>

      <section>
        <div className="filter-row" style={{ justifyContent: "space-between" }}>
          <h2>热门学习路径</h2>
          <Link href="/paths" className="button">
            查看全部
          </Link>
        </div>
        <div className="grid cols-3 stagger">
          {paths.map((path) => (
            <PathCard key={path.id} path={path} />
          ))}
        </div>
      </section>

      <section>
        <div className="filter-row" style={{ justifyContent: "space-between" }}>
          <h2>最近更新资料</h2>
          <Link href="/resources" className="button">
            更多资料
          </Link>
        </div>
        <div className="grid cols-3 stagger">
          {resources.items.map((item) => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
