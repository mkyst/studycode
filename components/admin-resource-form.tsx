"use client";

import { useState } from "react";

export function AdminResourceForm() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      title: String(formData.get("title") ?? ""),
      sourceUrl: String(formData.get("sourceUrl") ?? ""),
      sourceDomain: String(formData.get("sourceDomain") ?? ""),
      type: String(formData.get("type") ?? "article"),
      difficulty: String(formData.get("difficulty") ?? "beginner"),
      language: String(formData.get("language") ?? "zh-CN"),
      estimatedMinutes: Number(formData.get("estimatedMinutes") ?? 30),
      summaryText: String(formData.get("summaryText") ?? ""),
      cachedBodyMarkdown: String(formData.get("cachedBodyMarkdown") ?? ""),
      tags: String(formData.get("tags") ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      pathSlugs: String(formData.get("pathSlugs") ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      stage: String(formData.get("stage") ?? "beginner")
    };

    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/resources", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": "demo-admin",
          "x-user-role": "admin"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        setMessage("录入失败，请检查字段格式。");
        return;
      }

      setMessage("录入成功。");
      event.currentTarget.reset();
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid" onSubmit={onSubmit}>
      <label>
        标题
        <input name="title" required />
      </label>
      <label>
        原文 URL
        <input name="sourceUrl" required type="url" />
      </label>
      <label>
        来源域名
        <input name="sourceDomain" required placeholder="example.com" />
      </label>
      <div className="grid cols-3">
        <label>
          类型
          <select name="type" defaultValue="article">
            <option value="article">article</option>
            <option value="video">video</option>
            <option value="course">course</option>
            <option value="doc">doc</option>
          </select>
        </label>
        <label>
          难度
          <select name="difficulty" defaultValue="beginner">
            <option value="beginner">beginner</option>
            <option value="basic">basic</option>
            <option value="intermediate">intermediate</option>
          </select>
        </label>
        <label>
          阶段
          <select name="stage" defaultValue="beginner">
            <option value="beginner">beginner</option>
            <option value="basic">basic</option>
            <option value="project">project</option>
          </select>
        </label>
      </div>
      <label>
        语言
        <input name="language" defaultValue="zh-CN" required />
      </label>
      <label>
        预计时长（分钟）
        <input name="estimatedMinutes" defaultValue={30} min={1} required type="number" />
      </label>
      <label>
        摘要
        <textarea name="summaryText" required rows={4} />
      </label>
      <label>
        缓存正文
        <textarea name="cachedBodyMarkdown" required rows={6} />
      </label>
      <label>
        标签（逗号分隔）
        <input name="tags" placeholder="javascript, react" />
      </label>
      <label>
        路径 slug（逗号分隔）
        <input name="pathSlugs" placeholder="frontend, backend" />
      </label>
      <button className="button" disabled={pending} type="submit">
        {pending ? "提交中..." : "录入资料"}
      </button>
      {message ? <p className="muted">{message}</p> : null}
    </form>
  );
}
