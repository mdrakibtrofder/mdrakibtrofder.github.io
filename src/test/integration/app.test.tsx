// Runs the whole site (router, theme, every section and real data) the way a visitor uses it.
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "@/app/App";
import { HEADER_OFFSET, NAV_GROUPS, SECTION_IDS } from "@/config/site";
import { certificates, profile, projects } from "@/data";
import { getSection, headings, scrollPageTo } from "@/test/utils";

const openSite = (url = "/") => {
  window.history.pushState(null, "", url);
  return render(<App />);
};

/** Gives each section a position, because jsdom does not lay out the page. */
const layOutSections = () => {
  const top = (id: string) => SECTION_IDS.indexOf(id) * 1000;
  vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (this: HTMLElement) {
    return Math.max(0, top(this.id));
  });
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return new DOMRect(0, Math.max(0, top(this.id)) - window.scrollY, 100, 100);
  });
  return top;
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("home page", () => {
  it("shows every section once, in menu order", () => {
    const { container } = openSite();
    expect([...container.querySelectorAll("main > section")].map((s) => s.id)).toEqual(SECTION_IDS);
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renders without React warnings or errors", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    openSite();
    expect(error).not.toHaveBeenCalled();
  });

  it("gives every link a destination, and opens new tabs safely", () => {
    openSite();
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href"), link.textContent ?? "").toBeTruthy();
      if (link.getAttribute("target") === "_blank") {
        expect(link.getAttribute("rel"), link.textContent ?? "").toContain("noopener");
      }
    }
  });
});

describe("routes", () => {
  it.each(["/teaching", "/#teaching"])("%s opens the home page and scrolls to the section", async (url) => {
    const top = layOutSections();
    openSite(url);
    await waitFor(() =>
      expect(window.scrollTo).toHaveBeenCalledWith({ top: top("teaching") - HEADER_OFFSET, behavior: "smooth" }),
    );
  });

  it.each(["/unknown", "/a/b/c"])("%s shows the 404 page, which leads back home", async (url) => {
    openSite(url);
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("link", { name: "Back to home" }));
    expect(window.location.pathname).toBe("/");
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
  });
});

describe("navigation", () => {
  it("goes to a section from the desktop menu", async () => {
    const top = layOutSections();
    openSite();
    await userEvent.click(screen.getByRole("button", { name: "Background" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Awards & Prizes" }));
    expect(window.location.hash).toBe("#awards");
    expect(window.scrollTo).toHaveBeenCalledWith({ top: top("awards") - HEADER_OFFSET, behavior: "smooth" });
  });

  it("reaches every section from the mobile menu", async () => {
    openSite();
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const nav = within(screen.getByRole("navigation"));
    for (const item of NAV_GROUPS.flatMap((g) => g.items)) {
      expect(nav.getByRole("link", { name: item.label })).toHaveAttribute("href", `#${item.id}`);
      expect(getSection(item.id)).toBeInTheDocument();
    }
  });

  it("highlights the menu group of the section on screen", () => {
    const top = layOutSections();
    openSite();
    const engineering = screen.getByRole("button", { name: "Engineering" });
    expect(engineering).not.toHaveClass("bg-secondary");
    scrollPageTo(top("skills"));
    expect(engineering).toHaveClass("bg-secondary");
    scrollPageTo(top("education"));
    expect(engineering).not.toHaveClass("bg-secondary");
  });

  it("scrolls from the hero buttons", async () => {
    const top = layOutSections();
    openSite();
    const hero = within(getSection("home"));
    await userEvent.click(hero.getByRole("button", { name: "Projects" }));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: top("projects") - HEADER_OFFSET, behavior: "smooth" });
    await userEvent.click(hero.getByRole("button", { name: "Teaching" }));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: top("teaching") - HEADER_OFFSET, behavior: "smooth" });
  });
});

describe("theme", () => {
  it("is remembered on the next visit", async () => {
    const { unmount } = openSite();
    await userEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement).toHaveClass("dark");
    unmount();
    document.documentElement.className = "";

    openSite();
    expect(document.documentElement).toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });
});

describe("sections working together", () => {
  it("keeps the project filter and the certificate tabs independent", async () => {
    openSite();
    const projectSection = within(getSection("projects"));
    const certificateSection = within(getSection("certificates"));
    const category = projects[0].type;

    await userEvent.click(projectSection.getAllByRole("tab")[1]);
    const inCategory = projects.filter((p) => p.type === category).map((p) => p.name);
    expect(headings(getSection("projects"))).toEqual(inCategory.slice(0, 6));
    expect(certificateSection.getAllByRole("tab")[0]).toHaveAttribute("aria-selected", "true");

    await userEvent.click(certificateSection.getAllByRole("tab")[1]);
    expect(headings(getSection("projects"))).toEqual(inCategory.slice(0, 6));
  });

  it("opens a certificate over the page and returns to it", async () => {
    openSite();
    const panel = within(getSection("certificates")).getByRole("tabpanel");
    const card = within(panel).getAllByRole("button")[0];
    const name = within(card).getByRole("heading").textContent!;
    const cert = certificates.find((c) => c.course_name === name)!;

    await userEvent.click(card);
    expect(within(screen.getByRole("dialog", { name })).getByText(cert.organization)).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(card).toHaveFocus();
  });
});
