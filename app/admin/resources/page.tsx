import { AdminResourceForm } from "@/components/admin-resource-form";

export default function AdminResourcesPage() {
  return (
    <div className="page-wrap grid">
      <section className="panel">
        <p className="kicker">Admin / Resources</p>
        <h1>资料管理</h1>
        <p className="muted">可直接在这里录入资料。当前演示环境使用 admin 请求头提交。</p>
      </section>
      <section className="card">
        <h3>录入新资料</h3>
        <AdminResourceForm />
      </section>
    </div>
  );
}
