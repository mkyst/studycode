export default function AdminSourcesPage() {
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Admin / Sources</p>
        <h1>来源管理</h1>
        <p className="muted">可在 Supabase 表 `sources` 管理域名启停，并批量下架关联内容。</p>
      </section>
    </div>
  );
}
