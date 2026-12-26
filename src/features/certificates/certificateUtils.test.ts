import { describe, expect, it } from "vitest";
import { certificateYear, parseCertificateDate, UNDATED } from "./certificateUtils";

describe("parseCertificateDate", () => {
  it.each([
    ["Mar 5, 2021", new Date(2021, 2, 5)],
    ["March 5, 2021", new Date(2021, 2, 5)],
    ["5 March, 2021", new Date(2021, 2, 5)],
    ["05/03/21", new Date(2021, 2, 5)],
    ["5 Mar 2021", new Date(2021, 2, 5)],
    ["Mar 2021", new Date(2021, 2, 1)],
    ["05.03.2021", new Date(2021, 2, 5)],
    ["2021", new Date(2021, 0, 1)],
  ])("reads %s", (text, date) => {
    expect(new Date(parseCertificateDate(text))).toEqual(date);
  });

  it.each(["", "N/A", "someday"])("gives 0 for %j", (text) => {
    expect(parseCertificateDate(text)).toBe(0);
  });
});

describe("certificateYear", () => {
  it("uses the parsed date", () => {
    expect(certificateYear("Mar 5, 2021")).toBe("2021");
  });

  it("finds a year inside text it cannot parse", () => {
    expect(certificateYear("Session 2019 (Autumn)")).toBe("2019");
  });

  it.each(["", "N/A", "someday"])("is Undated for %j", (text) => {
    expect(certificateYear(text)).toBe(UNDATED);
  });
});
