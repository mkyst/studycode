import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="page-wrap">
      <section className="panel" style={{ maxWidth: 520, margin: "0 auto" }}>
        <p className="kicker">Auth</p>
        <h1>注册</h1>
        <form className="grid">
          <label>
            邮箱
            <input placeholder="you@example.com" type="email" />
          </label>
          <label>
            密码
            <input placeholder="至少 8 位" type="password" />
          </label>
          <button className="button" type="button">
            创建账号（示例）
          </button>
        </form>
        <p className="muted">
          已有账号？<Link href="/auth/login">去登录</Link>
        </p>
      </section>
    </div>
  );
}
