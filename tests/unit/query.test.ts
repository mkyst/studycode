import { describe, expect, it } from "vitest";
import { resources } from "@/lib/mock-data";
import { applyResourceQuery } from "@/lib/query";

describe("applyResourceQuery", () => {
  it("filters by q", () => {
    const result = applyResourceQuery(resources, { q: "Next.js" });
    expect(result.items.length).toBe(1);
    expect(result.items[0].id).toBe("res-2");
  });

  it("sorts by difficulty", () => {
    const result = applyResourceQuery(resources, { sort: "difficulty" });
    expect(result.items[0].difficulty).toBe("beginner");
  });

  it("supports pagination", () => {
    const result = applyResourceQuery(resources, { page: 2, pageSize: 2 });
    expect(result.pagination.page).toBe(2);
    expect(result.items.length).toBe(1);
  });
});
