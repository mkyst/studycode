import { PathCard } from "@/components/path-card";
import { listLearningPaths } from "@/lib/db";

export default async function PathsPage() {
  const paths = await listLearningPaths();
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Paths</p>
        <h1>学习路径总览</h1>
        <p className="muted">按方向和阶段逐步推进，减少盲目搜资料的时间成本。</p>
      </section>
      <section className="grid cols-3 stagger">
        {paths.map((path) => (
          <PathCard key={path.id} path={path} />
        ))}
      </section>
    </div>
  );
}
