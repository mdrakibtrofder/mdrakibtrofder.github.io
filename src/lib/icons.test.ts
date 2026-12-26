import { Award, BookOpen, Database } from "lucide-react";
import { describe, expect, it } from "vitest";
import { getIcon } from "./icons";

describe("getIcon", () => {
  it("returns the icon registered under a name", () => {
    expect(getIcon("database")).toBe(Database);
  });

  it("falls back to Award when the name is unknown or missing", () => {
    expect(getIcon("does-not-exist")).toBe(Award);
    expect(getIcon()).toBe(Award);
  });

  it("uses the given fallback", () => {
    expect(getIcon("does-not-exist", BookOpen)).toBe(BookOpen);
  });
});
