import Link from "next/link";
import { ResourceListItem } from "@/lib/types";

export function ResourceCard({ item }: { item: ResourceListItem }) {
  return (
    <article className="card">
      <p className="kicker">{item.type}</p>
      <h3>{item.title}</h3>
      <p className="muted">
        {item.sourceDomain} · {item.estimatedMinutes} 分钟 · {item.difficulty}
      </p>
      <div className="tags">
        {item.tags.map((tag) => (
          <span key={tag} className="tag">
            #{tag}
          </span>
        ))}
      </div>
      <div style={{ marginTop: "0.8rem" }}>
        <Link className="button" href={`/resources/${item.id}`}>
          查看详情
        </Link>
      </div>
    </article>
  );
}
