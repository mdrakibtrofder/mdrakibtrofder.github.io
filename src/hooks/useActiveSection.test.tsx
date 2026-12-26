import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { scrollPageTo } from "@/test/utils";
import { useActiveSection } from "./useActiveSection";

const IDS = ["home", "about", "contact"];

describe("useActiveSection", () => {
  beforeEach(() => {
    IDS.forEach((id, i) => {
      const el = document.createElement("section");
      el.id = id;
      Object.defineProperty(el, "offsetTop", { value: i * 1000 });
      document.body.append(el);
    });
  });
  afterEach(() => {
    IDS.forEach((id) => document.getElementById(id)?.remove());
  });

  it("starts on the first section", () => {
    const { result } = renderHook(() => useActiveSection(IDS));
    expect(result.current).toBe("home");
  });

  it("follows the scroll position in both directions", () => {
    const { result } = renderHook(() => useActiveSection(IDS));
    scrollPageTo(1000);
    expect(result.current).toBe("about");
    scrollPageTo(2500);
    expect(result.current).toBe("contact");
    scrollPageTo(0);
    expect(result.current).toBe("home");
  });

  it("switches slightly early, by the offset", () => {
    const { result } = renderHook(() => useActiveSection(IDS, 50));
    scrollPageTo(949);
    expect(result.current).toBe("home");
    scrollPageTo(950);
    expect(result.current).toBe("about");
  });
});
