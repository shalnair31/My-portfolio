import { describe, expect, it } from "vitest";
import { credibility, recognition, publishedWriting } from "@/lib/content";
import { history } from "@/lib/history";

describe("Retained existing-site evidence", () => {
  it("retains the published 30+, 12+, 50+ and three-award figures", () => {
    expect(credibility.map(({ value, suffix }) => `${value}${suffix}`)).toEqual(["30+", "12+", "50+", "10k+", "3"]);
  });
  it("attributes the 2022 award to HTC rather than Shalini", () => {
    expect(recognition.find((award) => award.year === "2022")?.recipient).toBe("HTC Global Services");
  });
  it("preserves all nine original initiatives", () => {
    expect(history.programmes).toHaveLength(9);
    expect(history.programmes.some((p) => p.title === "Prabodhana — Coaching & Mentoring")).toBe(true);
  });
  it("preserves all six community affiliations", () => {
    expect(history.foundations).toHaveLength(6);
    expect(history.foundations.some((f) => f.title === "Drishtee Foundation")).toBe(true);
  });
  it("retains seven published essays with real document targets", () => {
    expect(publishedWriting).toHaveLength(7);
    expect(publishedWriting.every((a) => a.url.endsWith(".pdf") && a.url.includes("/__l5e/assets-v1/"))).toBe(true);
  });
});
