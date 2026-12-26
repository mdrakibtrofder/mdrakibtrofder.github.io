import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ExternalLink from "./ExternalLink";
import LogoBox from "./LogoBox";
import Section from "./Section";
import ShowMoreButton from "./ShowMoreButton";
import Tag from "./Tag";
import { Timeline, TimelineItem } from "./Timeline";

describe("ExternalLink", () => {
  it("opens in a new tab safely", () => {
    render(<ExternalLink href="https://example.com" className="mt-4">Docs</ExternalLink>);
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveClass("mt-4");
  });
});

describe("LogoBox", () => {
  it("shows the logo", () => {
    render(<LogoBox src="/logo.png" alt="Acme logo" />);
    expect(screen.getByRole("img", { name: "Acme logo" })).toHaveAttribute("src", "/logo.png");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("shows an icon when there is no logo", () => {
    const { container } = render(<LogoBox alt="Acme logo" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("shows an icon when the logo fails to load", () => {
    const { container } = render(<LogoBox src="/broken.png" alt="Acme logo" />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("links to the organisation when it has a website", () => {
    render(<LogoBox alt="Acme logo" href="https://acme.test" />);
    expect(screen.getByRole("link", { name: "Acme logo" })).toHaveAttribute("href", "https://acme.test");
  });
});

describe("Section", () => {
  it("shows only the parts it is given", () => {
    const { container } = render(<Section id="demo" title="Demo">Body</Section>);
    expect(container.querySelector("section#demo")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Demo" })).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(container.querySelector("header p")).not.toBeInTheDocument();
  });

  it("shows the eyebrow in the accent colour, the description and the action", () => {
    render(
      <Section id="demo" title="Demo" eyebrow="Label" accent="academic" description="About it" action={<button>Act</button>}>
        Body
      </Section>,
    );
    expect(screen.getByText("Label")).toHaveClass("text-academic");
    expect(screen.getByText("About it")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Act" })).toBeInTheDocument();
  });
});

describe("ShowMoreButton", () => {
  it("shows the label and hidden count when collapsed", () => {
    render(<ShowMoreButton expanded={false} onToggle={() => {}} hiddenCount={4} label="Show all" />);
    expect(screen.getByRole("button", { name: "Show all (4)" })).toHaveAttribute("aria-expanded", "false");
  });

  it("leaves the count out when nothing is hidden", () => {
    render(<ShowMoreButton expanded={false} onToggle={() => {}} />);
    expect(screen.getByRole("button", { name: "Show more" })).toBeInTheDocument();
  });

  it("offers to collapse when expanded and reports clicks", async () => {
    const onToggle = vi.fn();
    render(<ShowMoreButton expanded onToggle={onToggle} hiddenCount={4} />);
    const button = screen.getByRole("button", { name: "Show less" });
    expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(button);
    expect(onToggle).toHaveBeenCalledOnce();
  });
});

describe("Tag", () => {
  it.each([
    ["neutral", "bg-secondary"],
    ["academic", "text-academic"],
    ["engineering", "text-engineering"],
    ["outline", "border"],
  ] as const)("styles the %s tone", (tone, className) => {
    render(<Tag tone={tone}>Docker</Tag>);
    expect(screen.getByText("Docker")).toHaveClass(className);
  });
});

describe("Timeline", () => {
  it("is an ordered list with a coloured dot for each entry", () => {
    render(
      <Timeline>
        <TimelineItem>First</TimelineItem>
        <TimelineItem tone="engineering">Second</TimelineItem>
      </Timeline>,
    );
    const items = screen.getAllByRole("listitem");
    expect(items.map((i) => i.textContent)).toEqual(["First", "Second"]);
    expect(items[1].querySelector("span")).toHaveClass("bg-engineering");
  });
});
