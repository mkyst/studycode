import Link from "next/link";
import { ResourceCard } from "@/components/resource-card";
import { getFavorites } from "@/lib/db";

export default async function FavoritesPage() {
  const favorites = await getFavorites("demo-user");
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">My Favorites</p>
        <h1>我的收藏</h1>
        <p className="muted">登录后可同步到真实账号。当前为演示用户 `demo-user`。</p>
      </section>
      {favorites.length === 0 ? (
        <section className="card">
          <p>你还没有收藏资料。</p>
          <Link href="/resources" className="button">
            去资料库看看
          </Link>
        </section>
      ) : (
        <section className="grid cols-2">
          {favorites.map((item) => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </section>
      )}
    </div>
  );
}
