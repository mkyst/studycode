import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Admin</p>
        <h1>后台管理</h1>
        <p className="muted">管理资料、来源、抓取任务和下架请求。</p>
      </section>
      <section className="grid cols-2">
        <article className="card">
          <h3>资料管理</h3>
          <p className="muted">录入、编辑和下架资料。</p>
          <Link href="/admin/resources" className="button">
            进入
          </Link>
        </article>
        <article className="card">
          <h3>来源管理</h3>
          <p className="muted">启停来源域名和抓取策略。</p>
          <Link href="/admin/sources" className="button">
            进入
          </Link>
        </article>
        <article className="card">
          <h3>抓取任务</h3>
          <p className="muted">查看爬取队列和失败日志。</p>
          <Link href="/admin/crawl" className="button">
            进入
          </Link>
        </article>
        <article className="card">
          <h3>投诉下架</h3>
          <p className="muted">版权投诉处理，目标 72 小时内完成。</p>
          <Link href="/admin/complaints" className="button">
            进入
          </Link>
        </article>
      </section>
    </div>
  );
}
