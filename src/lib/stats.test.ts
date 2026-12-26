import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { certificates, projects, teaching } from "@/data";
import { monthsInRange, stats } from "./stats";

describe("monthsInRange", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 15));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["January 2024 - January 2026", 24],
    ["Jan 2024 - Mar 2024", 2],
    ["Jan 2024 – Mar 2024", 2],
    ["January 2026 - Present", 5],
    ["March 2024 - January 2024", 0],
    ["not a date", 0],
    ["", 0],
  ])("%j is %i months", (range, months) => {
    expect(monthsInRange(range)).toBe(months);
  });
});

describe("stats", () => {
  it("counts each course code once", () => {
    const codes = teaching.courses.map((c) => c.code);
    expect(stats.courses).toBe(codes.filter((c, i) => codes.indexOf(c) === i).length);
  });

  it("matches the number of projects and public certificates", () => {
    expect(stats.projects).toBe(projects.length);
    expect(stats.certificates).toBe(certificates.length);
  });

  it("gives whole, positive numbers for years and students", () => {
    expect(Number.isInteger(stats.industryYears)).toBe(true);
    expect(stats.industryYears).toBeGreaterThan(0);
    expect(stats.studentsMentored).toBeGreaterThan(0);
  });
});
