export default function RemovalPage() {
  return (
    <div className="page-wrap">
      <section className="panel">
        <p className="kicker">Legal</p>
        <h1>下架请求</h1>
        <p className="muted">请提供资料链接、权属证明与联系方式。我们将在 72 小时内处理。</p>
        <form className="grid" style={{ marginTop: "1rem" }}>
          <label>
            资料链接
            <input placeholder="https://..." />
          </label>
          <label>
            请求原因
            <textarea placeholder="请描述版权问题" rows={5} />
          </label>
          <button type="button" className="button">
            提交（示例）
          </button>
        </form>
      </section>
    </div>
  );
}
