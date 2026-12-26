import { useQueryClient } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { useTheme } from "next-themes";
import { describe, expect, it } from "vitest";
import Providers from "./providers";

const Probe = () => {
  const { theme } = useTheme();
  const client = useQueryClient();
  return <p>{`${theme} ${client.getDefaultOptions().queries?.refetchOnWindowFocus}`}</p>;
};

describe("Providers", () => {
  it("provides the light theme by default and the query client", () => {
    render(<Providers><Probe /></Providers>);
    expect(screen.getByText("light false")).toBeInTheDocument();
  });

  it("remembers the saved theme", () => {
    localStorage.setItem("site-theme", "dark");
    render(<Providers><Probe /></Providers>);
    expect(screen.getByText("dark false")).toBeInTheDocument();
  });
});
