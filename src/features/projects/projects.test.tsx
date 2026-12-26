import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { projects } from "@/data";
import { headings } from "@/test/utils";
import type { Project } from "@/types";
import ProjectCard from "./ProjectCard";
import ProjectsSection from "./ProjectsSection";

const project: Project = {
  name: "Demo",
  type: "Course Oriented Project",
  technologies: ["React", "Docker"],
  description: "A demo project.",
};

describe("ProjectCard", () => {
  it("shows the project, with a shortened category and no link", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByRole("heading", { name: "Demo" })).toBeInTheDocument();
    for (const text of ["Course Oriented", "A demo project.", "React", "Docker"]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it.each([
    ["https://github.com/me/demo", "Source code"],
    ["https://me.github.io/demo", "Open project"],
  ])("labels %s as %s", (url, name) => {
    render(<ProjectCard project={{ ...project, url }} />);
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", url);
  });
});

describe("ProjectsSection", () => {
  const names = () => headings(document.getElementById("projects")!);

  it("starts with six projects, then shows all and collapses again", async () => {
    render(<ProjectsSection />);
    expect(names()).toHaveLength(6);
    await userEvent.click(screen.getByRole("button", { name: `Show all projects (${projects.length - 6})` }));
    expect([...names()].sort()).toEqual(projects.map((p) => p.name).sort());
    await userEvent.click(screen.getByRole("button", { name: "Show less" }));
    expect(names()).toHaveLength(6);
  });

  it("mixes the categories in All", () => {
    render(<ProjectsSection />);
    const categories = [...new Set(projects.map((p) => p.type))];
    const firstOfEach = categories.map((c) => projects.find((p) => p.type === c)!.name);
    expect(names().slice(0, categories.length)).toEqual(firstOfEach.slice(0, 6));
  });

  it("filters by category", async () => {
    render(<ProjectsSection />);
    const categories = [...new Set(projects.map((p) => p.type))];
    const tabs = within(screen.getByRole("tablist", { name: "Project category" })).getAllByRole("tab");
    expect(tabs).toHaveLength(categories.length + 1);

    for (const [i, category] of categories.entries()) {
      const expected = projects.filter((p) => p.type === category).map((p) => p.name);
      await userEvent.click(tabs[i + 1]);
      expect(tabs[i + 1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[i + 1]).toHaveTextContent(String(expected.length));
      expect(names()).toEqual(expected.slice(0, 6));
    }
  });

  it("collapses the list when the category changes", async () => {
    render(<ProjectsSection />);
    await userEvent.click(screen.getByRole("button", { name: /^Show all projects/ }));
    const tabs = screen.getAllByRole("tab");
    await userEvent.click(tabs[1]);
    await userEvent.click(tabs[0]);
    expect(names()).toHaveLength(6);
  });
});
