import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { certificates } from "@/data";
import type { Certificate } from "@/types";
import CertificateDetail from "./CertificateDetail";
import CertificatesSection from "./CertificatesSection";
import { certificateYear, parseCertificateDate } from "./certificateUtils";

const cert: Certificate = {
  id: "c1",
  type: "Course Certificate",
  issued_to: "Someone",
  organization: "Acme Academy",
  course_name: "Testing 101",
  signed_by: "",
  issued_date: "Mar 2021",
  credential_id: "ABC-123",
  is_sensitive_certificate: false,
  image: "/testing.jpg",
};

const showDetail = (value: Certificate) =>
  render(
    <Dialog open>
      <DialogContent>
        <CertificateDetail cert={value} />
      </DialogContent>
    </Dialog>,
  );

describe("CertificateDetail", () => {
  it("shows the details and the image", () => {
    showDetail(cert);
    expect(screen.getByRole("heading", { name: "Testing 101" })).toBeInTheDocument();
    for (const text of ["Acme Academy", "Course Certificate", "Mar 2021", "ABC-123"]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getByRole("img", { name: "Testing 101" })).toHaveAttribute("src", "/testing.jpg");
  });

  it("copes with a missing signer, credential and image", () => {
    showDetail({ ...cert, credential_id: null, image: null });
    expect(screen.getByText("N/A")).toBeInTheDocument();
    expect(screen.queryByText("Credential ID")).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});

describe("CertificatesSection", () => {
  const cards = () => within(screen.getByRole("tabpanel")).queryAllByRole("button");
  const tabName = (tab: HTMLElement) => tab.firstChild?.textContent ?? "";

  it("starts on All with the first 30, newest first", () => {
    render(<CertificatesSection />);
    const [all] = screen.getAllByRole("tab");
    expect(all).toHaveTextContent(`All${certificates.length}`);
    expect(all).toHaveAttribute("aria-selected", "true");
    expect(cards()).toHaveLength(Math.min(30, certificates.length));

    const newest = Math.max(...certificates.map((c) => parseCertificateDate(c.issued_date)));
    const newestNames = certificates
      .filter((c) => parseCertificateDate(c.issued_date) === newest)
      .map((c) => c.course_name);
    expect(newestNames).toContain(within(cards()[0]).getByRole("heading").textContent);
  });

  it("shows more until every certificate is visible", async () => {
    render(<CertificatesSection />);
    for (let shown = 30; shown < certificates.length; shown += 30) {
      expect(cards()).toHaveLength(shown);
      const more = screen.getByRole("button", { name: /^Show more/ });
      expect(more).toHaveTextContent(String(certificates.length - shown));
      await userEvent.click(more);
    }
    expect(cards()).toHaveLength(certificates.length);
    expect(screen.queryByRole("button", { name: /^Show more/ })).not.toBeInTheDocument();
  });

  it("has year tabs, newest first, that filter the list", async () => {
    render(<CertificatesSection />);
    const tabs = screen.getAllByRole("tab").slice(1);
    const years = tabs.map(tabName).filter((y) => /^\d+$/.test(y)).map(Number);
    expect(years).toEqual([...years].sort((a, b) => b - a));

    for (const tab of tabs) {
      await userEvent.click(tab);
      const expected = certificates.filter((c) => certificateYear(c.issued_date) === tabName(tab));
      expect(tab).toHaveAttribute("aria-selected", "true");
      expect(cards()).toHaveLength(Math.min(12, expected.length));
      const names = expected.map((c) => c.course_name);
      for (const card of cards()) {
        expect(names).toContain(within(card).getByRole("heading").textContent);
      }
    }
  });

  it("goes back to the first 30 when All is chosen again", async () => {
    render(<CertificatesSection />);
    const [all, firstYear] = screen.getAllByRole("tab");
    await userEvent.click(screen.getByRole("button", { name: /^Show more/ }));
    await userEvent.click(firstYear);
    await userEvent.click(all);
    expect(cards()).toHaveLength(Math.min(30, certificates.length));
  });

  it("opens and closes a certificate", async () => {
    render(<CertificatesSection />);
    const name = within(cards()[0]).getByRole("heading").textContent!;
    await userEvent.click(cards()[0]);
    expect(screen.getByRole("dialog", { name })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
