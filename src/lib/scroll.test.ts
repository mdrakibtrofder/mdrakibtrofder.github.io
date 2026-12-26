import { afterEach, describe, expect, it, vi } from "vitest";
import { HEADER_OFFSET } from "@/config/site";
import { scrollToSection } from "./scroll";

describe("scrollToSection", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("scrolls to the section, leaving room for the fixed header", () => {
    document.body.innerHTML = '<section id="teaching"></section>';
    const el = document.getElementById("teaching")!;
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({ top: 500 } as DOMRect);
    window.scrollY = 100;

    scrollToSection("teaching");

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 600 - HEADER_OFFSET, behavior: "smooth" });
  });

  it("passes on the scroll behavior", () => {
    document.body.innerHTML = '<section id="teaching"></section>';
    scrollToSection("teaching", "auto");
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "auto" }));
  });

  it("does nothing when the section does not exist", () => {
    scrollToSection("missing");
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});
