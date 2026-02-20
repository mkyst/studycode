import { UploadForm } from "@/components/upload-form";
import { listSubmissions } from "@/lib/db";

export default async function UploadPage() {
  const submissions = await listSubmissions("demo-user");

  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">My Uploads</p>
        <h1>个人上传资料</h1>
        <p className="muted">提交后进入审核队列。审核通过后可进入公开资料库。</p>
      </section>

      <section className="card">
        <h3>上传新资料</h3>
        <UploadForm />
      </section>

      <section className="card">
        <h3>我的提交记录</h3>
        {submissions.length === 0 ? (
          <p className="muted">还没有提交记录。</p>
        ) : (
          <div className="grid">
            {submissions.map((item) => (
              <article key={item.id} className="panel">
                <h4 style={{ margin: 0 }}>{item.title}</h4>
                <p className="muted">
                  {item.sourceDomain} · 状态：{item.status} · {new Date(item.createdAt).toLocaleString("zh-CN")}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
