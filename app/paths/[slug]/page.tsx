import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceCard } from "@/components/resource-card";
import { learningPaths, stageLabelMap } from "@/lib/mock-data";
import { listPathResources } from "@/lib/db";

export default async function PathDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = learningPaths.find((item) => item.slug === slug);
  if (!path) notFound();

  const resources = await listPathResources(slug);
  const grouped = {
    beginner: resources.filter((item) => item.stage === "beginner"),
    basic: resources.filter((item) => item.stage === "basic"),
    project: resources.filter((item) => item.stage === "project")
  };

  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Path Detail</p>
        <h1>{path.title}</h1>
        <p className="muted">{path.description}</p>
        <Link href="/resources" className="button">
          查看全部资料
        </Link>
      </section>

      {Object.entries(grouped).map(([stage, stageItems]) => (
        <section key={stage} className="grid">
          <h2>{stageLabelMap[stage as keyof typeof stageLabelMap]}</h2>
          {stageItems.length === 0 ? (
            <article className="card muted">该阶段暂未收录资料</article>
          ) : (
            <div className="grid cols-2 stagger">
              {stageItems.map((item) => (
                <ResourceCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
