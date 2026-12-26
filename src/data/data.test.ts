import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import rawCertificates from "../../public/certificates/certificate_details.json";
import * as data from "./index";

// Compared by exact name: GitHub Pages is case-sensitive, while macOS and Windows are not.
const publicFiles = new Set(
  readdirSync(path.resolve(process.cwd(), "public"), { recursive: true }).map(
    (f) => `/${String(f).split(path.sep).join("/")}`,
  ),
);

/** Every string in the data, including nested ones, with the path to it. */
const strings = (value: unknown, at = ""): { at: string; key: string; value: string }[] => {
  if (typeof value === "string") return [{ at, key: at.split(".").pop() ?? "", value }];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => strings(v, at ? `${at}.${k}` : k));
  }
  return [];
};

const all = strings({ ...data });

describe("site data", () => {
  it("loads every JSON file with content in it", () => {
    const jsonFiles = readdirSync(path.resolve(process.cwd(), "src/data")).filter((f) => f.endsWith(".json"));
    for (const file of jsonFiles) {
      const value = data[file.replace(".json", "") as keyof typeof data];
      expect(value, file).toBeDefined();
      expect(Object.keys(value).length, file).toBeGreaterThan(0);
    }
  });

  it("only points to images that exist in public/", () => {
    const missing = all
      .filter(({ key, value }) => (key === "logo" || key === "image") && value.startsWith("/"))
      .filter(({ value }) => !publicFiles.has(decodeURIComponent(value)))
      .map(({ at, value }) => `${at}: ${value}`);
    expect(missing).toEqual([]);
  });

  it("only has valid http(s) links", () => {
    const invalid = all
      // An empty url means "no link".
      .filter(({ key, value }) => (key === "url" || key === "link") && value !== "")
      .filter(({ value }) => !URL.canParse(value) || !/^https?:$/.test(new URL(value).protocol))
      .map(({ at, value }) => `${at}: ${value}`);
    expect(invalid).toEqual([]);
  });

  it("never exposes certificates marked as sensitive", () => {
    const sensitive = rawCertificates.filter((c) => c.is_sensitive_certificate).map((c) => c.id);
    const shown = data.certificates.map((c) => c.id);
    expect(shown.filter((id) => sensitive.includes(id))).toEqual([]);
    expect(shown).toHaveLength(rawCertificates.length - sensitive.length);
  });

  it.each([
    ["certificates", data.certificates.map((c) => c.id)],
    ["projects", data.projects.map((p) => p.name)],
    ["awards", data.awards.map((a) => a.title)],
    ["programs", data.programs.map((p) => p.title)],
    ["workshops", data.workshops.map((w) => w.title)],
    ["courses", data.teaching.courses.map((c) => `${c.semester} ${c.code}`)],
  ])("has no duplicate %s", (_name, keys) => {
    // These values are React keys, so a duplicate makes a card disappear or repeat.
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([]);
  });
});
