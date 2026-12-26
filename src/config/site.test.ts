import { describe, expect, it } from "vitest";
import { NAV_GROUPS, SECTION_IDS } from "./site";

describe("site config", () => {
  it("has no duplicate section ids", () => {
    expect(new Set(SECTION_IDS).size).toBe(SECTION_IDS.length);
  });

  it("starts with home, ends with contact and includes every menu item", () => {
    expect(SECTION_IDS[0]).toBe("home");
    expect(SECTION_IDS[SECTION_IDS.length - 1]).toBe("contact");
    const menuIds = NAV_GROUPS.flatMap((g) => g.items.map((i) => i.id));
    expect(SECTION_IDS).toEqual(expect.arrayContaining(menuIds));
  });
});
