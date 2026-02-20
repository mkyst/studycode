export default function AdminCrawlPage() {
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Admin / Crawl</p>
        <h1>抓取任务</h1>
        <p className="muted">通过 `/api/admin/crawl/run` 触发任务，状态记录在 `crawl_jobs`。</p>
      </section>
    </div>
  );
}
