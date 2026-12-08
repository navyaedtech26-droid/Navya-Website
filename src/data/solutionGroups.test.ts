import { describe, it, expect } from "vitest";
import { SOLUTION_GROUPS } from "@/data/solutionGroups";
import { solutionPages } from "@/data/servicePages";

describe("SOLUTION_GROUPS", () => {
  it("lists every solution page exactly once", () => {
    const grouped = SOLUTION_GROUPS.flatMap((g) => g.slugs).sort();
    const pages = solutionPages.map((p) => p.slug).sort();
    expect(grouped).toEqual(pages);
  });
});
