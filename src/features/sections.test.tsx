// Sections that mainly display their data file. The expected values come from the data,
// so editing the JSON does not break these tests.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  awards,
  content,
  education,
  experience,
  mentorship,
  profile,
  programs,
  skills,
  supervision,
  volunteer,
  workshops,
} from "@/data";
import { stats } from "@/lib/stats";
import { getSection, headings } from "@/test/utils";
import About from "./about/About";
import AwardsSection from "./awards/AwardsSection";
import ContactSection from "./contact/ContactSection";
import ContentSection from "./content/ContentSection";
import EducationSection from "./education/EducationSection";
import ExperienceSection from "./experience/ExperienceSection";
import Hero from "./hero/Hero";
import MentorshipSection from "./mentorship/MentorshipSection";
import ProgramsSection from "./programs/ProgramsSection";
import SkillsSection from "./skills/SkillsSection";
import SupervisionSection from "./supervision/SupervisionSection";
import VolunteerSection from "./volunteer/VolunteerSection";
import WorkshopsSection from "./workshops/WorkshopsSection";

describe("Hero", () => {
  it("introduces the person", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByText(profile.headline)).toBeInTheDocument();
    expect(screen.getByText(profile.summary)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: profile.affiliation.name })).toHaveAttribute("href", profile.affiliation.url);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", `mailto:${profile.contact.email}`);
  });

  it("lets visitors view and download the CV", () => {
    render(<Hero />);
    const view = screen.getByRole("link", { name: "View CV" });
    const download = screen.getByRole("link", { name: "Download CV" });
    expect(view).toHaveAttribute("target", "_blank");
    expect(download).toHaveAttribute("download");
    expect(download).toHaveAttribute("href", view.getAttribute("href"));
  });

  it("shows the calculated numbers", () => {
    render(<Hero />);
    const value = (label: string) => screen.getByText(label).nextElementSibling;
    expect(value("Courses taught")).toHaveTextContent(String(stats.courses));
    expect(value("Students mentored")).toHaveTextContent(String(stats.studentsMentored));
    expect(value("Years in industry")).toHaveTextContent(`${stats.industryYears}+`);
    expect(value("Projects built")).toHaveTextContent(String(stats.projects));
  });
});

describe("About", () => {
  it("shows both tracks with their points", () => {
    render(<About />);
    for (const track of Object.values(profile.tracks)) {
      const card = screen.getByRole("heading", { name: track.title }).closest("article")!;
      expect(within(card).getByText(track.role)).toBeInTheDocument();
      expect(within(card).getAllByRole("listitem").map((li) => li.textContent)).toEqual(track.points);
    }
  });
});

describe("ExperienceSection", () => {
  it("lists full-time jobs first, then internships", () => {
    render(<ExperienceSection />);
    const roles = (type: string) => experience.filter((e) => e.type === type).map((e) => e.role);
    expect(headings(getSection("experience"))).toEqual([
      ...roles("Full-time"),
      "Internships & research",
      ...roles("Internship"),
    ]);
  });

  it("shows the details of every job", () => {
    render(<ExperienceSection />);
    const cards = screen.getAllByRole("article");
    const ordered = [
      ...experience.filter((e) => e.type === "Full-time"),
      ...experience.filter((e) => e.type === "Internship"),
    ];
    ordered.forEach((job, i) => {
      const card = within(cards[i]);
      expect(card.getByText(job.company)).toBeInTheDocument();
      expect(card.getByText(job.duration)).toBeInTheDocument();
      expect(card.getByText(job.track === "academic" ? "Academia" : "Industry")).toBeInTheDocument();
      job.responsibilities.forEach((r) => expect(card.getByText(r)).toBeInTheDocument());
    });
  });
});

describe("MentorshipSection", () => {
  it("shows every mentorship with its projects", () => {
    render(<MentorshipSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(mentorship.length);
    mentorship.forEach((m, i) => {
      const card = within(cards[i]);
      expect(card.getByRole("heading", { name: m.role })).toBeInTheDocument();
      expect(card.getByText(m.studentCount)).toBeInTheDocument();
      expect(card.getAllByRole("listitem").map((li) => li.textContent)).toEqual(m.projects);
    });
  });

  it("keeps the internal notes private", () => {
    render(<MentorshipSection />);
    mentorship.forEach((m) => m.notes && expect(screen.queryByText(m.notes)).not.toBeInTheDocument());
  });
});

describe("WorkshopsSection", () => {
  it("shows every workshop with its tags", () => {
    render(<WorkshopsSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(workshops.length);
    workshops.forEach((w, i) => {
      const card = within(cards[i]);
      expect(card.getByRole("heading", { name: w.title })).toBeInTheDocument();
      expect(card.getByText(w.date)).toBeInTheDocument();
      w.tags?.forEach((t) => expect(card.getByText(t)).toBeInTheDocument());
    });
  });
});

describe("SkillsSection", () => {
  it("shows every skill and links every certification", () => {
    render(<SkillsSection />);
    for (const skill of [...skills.languages_frameworks, ...skills.tools_technologies]) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }
    const links = screen.getAllByRole("link").map((a) => [a.textContent, a.getAttribute("href")]);
    expect(links).toHaveLength(skills.certifications.length);
    expect(links).toEqual(expect.arrayContaining(skills.certifications.map((c) => [c.name, c.url])));
  });

  it("groups the certifications under each tag once", () => {
    render(<SkillsSection />);
    for (const tag of new Set(skills.certifications.map((c) => c.tag))) {
      const expected = skills.certifications.filter((c) => c.tag === tag);
      const group = screen.getByText(tag).parentElement!;
      expect(within(group).getAllByRole("link")).toHaveLength(expected.length);
    }
  });
});

describe("EducationSection", () => {
  const main = education.filter((e) => !e.isMore);
  const more = education.filter((e) => e.isMore);

  it("hides earlier education until asked", async () => {
    render(<EducationSection />);
    expect(headings(getSection("education"))).toEqual(main.map((e) => e.degree));
    await userEvent.click(screen.getByRole("button", { name: `Show primary education (${more.length})` }));
    expect(headings(getSection("education"))).toEqual([...main, ...more].map((e) => e.degree));
    await userEvent.click(screen.getByRole("button", { name: "Show less" }));
    expect(headings(getSection("education"))).toEqual(main.map((e) => e.degree));
  });

  it("shows results and achievements", () => {
    render(<EducationSection />);
    const cards = screen.getAllByRole("article");
    main.forEach((e, i) => {
      if (e.result) expect(cards[i]).toHaveTextContent(e.result);
      e.achievements.forEach((a) => expect(cards[i]).toHaveTextContent(a));
    });
  });
});

describe("ProgramsSection", () => {
  it("shows every program", () => {
    render(<ProgramsSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(programs.length);
    programs.forEach((p, i) => {
      expect(cards[i]).toHaveTextContent(p.title.toLowerCase());
      expect(cards[i]).toHaveTextContent(p.organization);
      expect(cards[i]).toHaveTextContent(p.duration);
    });
  });
});

describe("AwardsSection", () => {
  it("shows every award, with the issuer only when there is one", () => {
    render(<AwardsSection />);
    expect(headings(getSection("awards"))).toEqual(awards.map((a) => a.title));
    const cards = screen.getAllByRole("article");
    awards.forEach((a, i) => {
      expect(cards[i]).toHaveTextContent(a.date);
      const issuer = within(cards[i]).queryByText(/^Issued by/);
      if (a.issuer) expect(issuer).toHaveTextContent(`Issued by ${a.issuer}`);
      else expect(issuer).not.toBeInTheDocument();
    });
  });
});

describe("SupervisionSection", () => {
  it("shows every entry with its people", () => {
    render(<SupervisionSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(supervision.length);
    supervision.forEach((s, i) => {
      expect(cards[i]).toHaveTextContent(s.institutes.join(" · "));
      expect(cards[i]).toHaveTextContent(s.supervisionType);
      for (const person of [s.supervisor, s.coSupervisor, s.mentor]) {
        if (!person) continue;
        const name = within(cards[i]).getByText(person.name);
        if (person.url) expect(name.closest("a")).toHaveAttribute("href", person.url);
        else expect(name.closest("a")).toBeNull();
      }
    });
  });
});

describe("VolunteerSection", () => {
  const organizations = [...new Set(volunteer.map((v) => v.organization.trim()))];

  it("shows one card per organisation, six at first", async () => {
    render(<VolunteerSection />);
    expect(screen.getAllByRole("article")).toHaveLength(Math.min(6, organizations.length));
    await userEvent.click(screen.getByRole("button", { name: `Show more (${organizations.length - 6})` }));
    expect(headings(getSection("volunteer")).sort()).toEqual([...organizations].sort());
  });

  it("lists every role, newest first within an organisation", async () => {
    render(<VolunteerSection />);
    await userEvent.click(screen.getByRole("button", { name: /^Show more/ }));
    for (const organization of organizations) {
      const card = screen.getByRole("heading", { name: organization }).closest("article")!;
      const durations = within(card).getAllByRole("listitem").map((li) => li.querySelector(".tabular-nums")!.textContent!);
      const expected = volunteer.filter((v) => v.organization.trim() === organization).map((v) => v.duration);
      expect([...durations].sort()).toEqual([...expected].sort());
      const starts = durations.map((d) => new Date(`1 ${d.split(/\s+[-–]\s+/)[0]}`).getTime());
      expect(starts).toEqual([...starts].sort((a, b) => b - a));
    }
  });
});

describe("ContentSection", () => {
  it.each([
    ["technical-content", content.technical],
    ["writings", content.writings],
    ["vlogs", content.vlogs],
  ])("links every channel in %s", (id, items) => {
    render(<ContentSection />);
    const links = within(getSection(id)).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual(items.map((i) => i.url));
    items.forEach((item, i) => expect(links[i]).toHaveTextContent(item.title));
  });
});

describe("ContactSection", () => {
  it("links to every way of getting in touch", () => {
    render(<ContactSection />);
    const { contact, socials, location } = profile;
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
      `mailto:${contact.email}`,
      `tel:${contact.phone}`,
      socials.linkedin,
      socials.github,
    ]);
    expect(screen.getByText(location).closest("a")).toBeNull();
  });
});
