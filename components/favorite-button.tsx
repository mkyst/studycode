"use client";

import { useState } from "react";

interface FavoriteButtonProps {
  resourceId: string;
  initialFavorited?: boolean;
}

export function FavoriteButton({ resourceId, initialFavorited = false }: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(initialFavorited);
  const [pending, setPending] = useState(false);

  async function toggleFavorite() {
    if (pending) return;
    setPending(true);
    try {
      const method = favorited ? "DELETE" : "POST";
      const response = await fetch(`/api/favorites/${resourceId}`, {
        method,
        headers: {
          "x-user-id": "demo-user",
          "x-user-role": "user"
        }
      });
      if (!response.ok) throw new Error("failed");
      setFavorited((prev) => !prev);
    } finally {
      setPending(false);
    }
  }

  return (
    <button className="button" disabled={pending} onClick={toggleFavorite} type="button">
      {pending ? "处理中..." : favorited ? "取消收藏" : "收藏资料"}
    </button>
  );
}
