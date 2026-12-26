import type { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { scrollToSection } from "@/lib/scroll";
import { useScrollToHash } from "./useScrollToHash";

vi.mock("@/lib/scroll", () => ({ scrollToSection: vi.fn() }));

const open = (url: string) =>
  renderHook(() => useScrollToHash(), {
    wrapper: ({ children }: { children: ReactNode }) => <MemoryRouter initialEntries={[url]}>{children}</MemoryRouter>,
  });

describe("useScrollToHash", () => {
  beforeEach(() => {
    vi.mocked(scrollToSection).mockClear();
    vi.useFakeTimers();
  });

  it.each([
    ["/#teaching", "teaching"],
    ["/#/teaching", "teaching"],
    ["/projects", "projects"],
    ["/projects#skills", "skills"],
  ])("%s scrolls to %s", (url, id) => {
    open(url);
    vi.runAllTimers();
    expect(scrollToSection).toHaveBeenCalledExactlyOnceWith(id);
  });

  it("does not scroll on the plain home page", () => {
    open("/");
    vi.runAllTimers();
    expect(scrollToSection).not.toHaveBeenCalled();
  });

  it("cancels the scroll when the page is left first", () => {
    open("/#teaching").unmount();
    vi.runAllTimers();
    expect(scrollToSection).not.toHaveBeenCalled();
  });
});
