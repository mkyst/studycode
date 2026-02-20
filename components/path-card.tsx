import Link from "next/link";
import { LearningPath } from "@/lib/types";

export function PathCard({ path }: { path: LearningPath }) {
  return (
    <article className="card">
      <p className="kicker">Learning Path</p>
      <h3>{path.title}</h3>
      <p className="muted">{path.description}</p>
      <Link className="button" href={`/paths/${path.slug}`}>
        查看路径
      </Link>
    </article>
  );
}
