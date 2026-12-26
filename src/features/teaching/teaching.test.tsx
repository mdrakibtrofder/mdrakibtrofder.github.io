import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { teaching } from "@/data";
import { headings } from "@/test/utils";
import type { Course } from "@/types";
import CourseCard from "./CourseCard";
import TeachingSection from "./TeachingSection";

const course: Course = {
  code: "CSE 101",
  title: "Testing",
  semester: "Summer 2026",
  type: "Theory",
  icon: "database",
  description: "How to test.",
};

describe("CourseCard", () => {
  it("shows the course, without a link when it has no site", () => {
    render(<CourseCard course={course} />);
    expect(screen.getByRole("heading", { name: "Testing" })).toBeInTheDocument();
    expect(screen.getByText("CSE 101")).toBeInTheDocument();
    expect(screen.getByText("Theory")).toHaveClass("text-academic");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("links to the course material", () => {
    render(<CourseCard course={{ ...course, type: "Sessional", url: "https://example.com" }} />);
    expect(screen.getByText("Sessional")).toHaveClass("border");
    expect(screen.getByRole("link", { name: "Course material" })).toHaveAttribute("href", "https://example.com");
  });
});

describe("TeachingSection", () => {
  const { courses, counseling } = teaching;
  const semesters = [...new Set(courses.map((c) => c.semester))];
  const titles = () => headings(document.getElementById("teaching")!, "h4");

  it("shows the counseling hours and room", () => {
    render(<TeachingSection />);
    for (const text of [...counseling.hours, counseling.room, counseling.institution]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it("starts on the first semester in the data", () => {
    render(<TeachingSection />);
    expect(screen.getByRole("tab", { name: semesters[0] })).toHaveAttribute("aria-selected", "true");
    expect(titles()).toEqual(courses.filter((c) => c.semester === semesters[0]).map((c) => c.title));
  });

  it.each([...semesters, "All semesters"])("filters by %s and counts the courses", async (semester) => {
    render(<TeachingSection />);
    await userEvent.click(screen.getByRole("tab", { name: semester }));
    const expected = semester === "All semesters" ? courses : courses.filter((c) => c.semester === semester);
    const theory = expected.filter((c) => c.type === "Theory").length;
    expect(titles()).toEqual(expected.map((c) => c.title));
    expect(
      screen.getByText(`${expected.length} courses · ${theory} theory · ${expected.length - theory} sessional`),
    ).toBeInTheDocument();
  });
});
