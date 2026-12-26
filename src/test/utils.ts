import { act } from "@testing-library/react";

/** Moves the page to `y` and fires a scroll event (jsdom has no real layout). */
export const scrollPageTo = (y: number) => {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true, writable: true });
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
};

/** The <section> with this id, or a clear failure when it is missing. */
export const getSection = (id: string): HTMLElement => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Section #${id} is not on the page`);
  return el;
};

/** Text of every heading of one level inside `root`, in page order. */
export const headings = (root: ParentNode, tag = "h3"): string[] =>
  [...root.querySelectorAll(tag)].map((h) => h.textContent ?? "");
