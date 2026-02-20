import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="page-wrap">
      <section className="panel" style={{ maxWidth: 520, margin: "0 auto" }}>
        <p className="kicker">Auth</p>
        <h1>登录</h1>
        <form className="grid">
          <label>
            邮箱
            <input placeholder="you@example.com" type="email" />
          </label>
          <label>
            密码
            <input placeholder="******" type="password" />
          </label>
          <button className="button" type="button">
            登录（示例）
          </button>
        </form>
        <p className="muted">
          还没有账号？<Link href="/auth/register">去注册</Link>
        </p>
      </section>
    </div>
  );
}
