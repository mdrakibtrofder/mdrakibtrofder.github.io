import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NAV_GROUPS } from "@/config/site";
import { profile } from "@/data";
import { scrollToSection } from "@/lib/scroll";
import { scrollPageTo } from "@/test/utils";
import BackToTop from "./BackToTop";
import Footer from "./Footer";
import Navigation from "./Navigation";
import ThemeToggle from "./ThemeToggle";

vi.mock("@/lib/scroll", () => ({ scrollToSection: vi.fn() }));

beforeEach(() => {
  vi.mocked(scrollToSection).mockClear();
});

describe("BackToTop", () => {
  it("appears after one screen of scrolling and hides again at the top", () => {
    render(<BackToTop />);
    const button = screen.getByRole("button", { name: "Back to top" });
    expect(button).toHaveClass("opacity-0");
    scrollPageTo(window.innerHeight + 1);
    expect(button).toHaveClass("opacity-100");
    scrollPageTo(0);
    expect(button).toHaveClass("opacity-0");
  });

  it("scrolls to the top when clicked", async () => {
    render(<BackToTop />);
    scrollPageTo(window.innerHeight + 1);
    await userEvent.click(screen.getByRole("button", { name: "Back to top" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});

describe("Footer", () => {
  it("shows the current year, the name and the social links", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(`${new Date().getFullYear()} ${profile.name}`))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.socials.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.socials.linkedin);
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute("href", profile.socials.youtube);
  });
});

describe("ThemeToggle", () => {
  it("switches between light and dark", async () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <ThemeToggle />
      </ThemeProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement).toHaveClass("dark");
    await userEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(document.documentElement).not.toHaveClass("dark");
  });
});

describe("Navigation", () => {
  it.each(NAV_GROUPS.map((g) => [g.label, g] as const))("opens the %s menu with its links", async (label, group) => {
    render(<Navigation activeSection="home" />);
    await userEvent.click(screen.getByRole("button", { name: label }));
    const items = within(await screen.findByRole("menu")).getAllByRole("menuitem");
    expect(items.map((i) => i.textContent)).toEqual(group.items.map((i) => i.label));
    expect(items.map((i) => i.getAttribute("href"))).toEqual(group.items.map((i) => `#${i.id}`));
  });

  it("highlights the group that holds the active section", () => {
    render(<Navigation activeSection="projects" />);
    expect(screen.getByRole("button", { name: "Engineering" })).toHaveClass("bg-secondary");
    expect(screen.getByRole("button", { name: "Teaching" })).not.toHaveClass("bg-secondary");
  });

  it("scrolls to a section and updates the address when a link is chosen", async () => {
    render(<Navigation activeSection="home" />);
    await userEvent.click(screen.getByRole("button", { name: "Teaching" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Workshops" }));
    expect(scrollToSection).toHaveBeenCalledWith("workshops");
    expect(window.location.hash).toBe("#workshops");
  });

  it("opens the mobile menu, and closes it after a choice", async () => {
    render(<Navigation activeSection="home" />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(screen.queryByRole("link", { name: "Certificates" })).not.toBeInTheDocument();

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("link", { name: "Certificates" }));

    expect(scrollToSection).toHaveBeenCalledWith("certificates");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: "Certificates" })).not.toBeInTheDocument();
  });
});
