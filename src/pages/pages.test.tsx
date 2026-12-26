import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { SECTION_IDS } from "@/config/site";
import NotFoundPage from "./NotFoundPage";
import SectionRoute from "./SectionRoute";

// The real home page is covered by src/test/integration.
vi.mock("./HomePage", () => ({ default: () => <p>Home page</p> }));

const openSection = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/:section" element={<SectionRoute />} />
      </Routes>
    </MemoryRouter>,
  );

describe("NotFoundPage", () => {
  it("explains the problem and links home", () => {
    render(<NotFoundPage />, { wrapper: MemoryRouter });
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });
});

describe("SectionRoute", () => {
  it.each(SECTION_IDS)("/%s opens the home page", (id) => {
    openSection(`/${id}`);
    expect(screen.getByText("Home page")).toBeInTheDocument();
  });

  it("shows the 404 page for an unknown section", () => {
    openSection("/unknown");
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});
