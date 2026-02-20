"use client";

import { useState } from "react";

export function UploadForm() {
  const [title, setTitle] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    try {
      const response = await fetch("/api/me/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": "demo-user",
          "x-user-role": "user"
        },
        body: JSON.stringify({
          title,
          sourceUrl,
          summaryText,
          tags: tags
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        })
      });

      if (!response.ok) {
        setMessage("提交失败，请检查字段后重试。");
        return;
      }

      setMessage("提交成功，已进入审核队列。");
      setTitle("");
      setSourceUrl("");
      setSummaryText("");
      setTags("");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid" onSubmit={onSubmit}>
      <label>
        标题
        <input required minLength={4} value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        原文链接
        <input required type="url" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} />
      </label>
      <label>
        摘要
        <textarea required minLength={8} rows={5} value={summaryText} onChange={(e) => setSummaryText(e.target.value)} />
      </label>
      <label>
        标签（逗号分隔）
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="javascript, react, beginner" />
      </label>
      <button className="button" disabled={pending} type="submit">
        {pending ? "提交中..." : "提交资料"}
      </button>
      {message ? <p className="muted">{message}</p> : null}
    </form>
  );
}
