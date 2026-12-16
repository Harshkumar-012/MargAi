import { describe, expect, it } from "vitest";

import {
  MAX_DETAIL_CHARS,
  MAX_SKILLS,
  addSkills,
  clampScore,
  collectDetails,
  isFresher,
  roleQuestion,
  scoreLabel,
} from "./coach.shared";

describe("scoreLabel", () => {
  it("calls 75 and above a strong resume", () => {
    expect(scoreLabel(75)).toBe("Strong resume");
  });
  it("calls 50–74 a good start", () => {
    expect(scoreLabel(74)).toBe("Good start, needs work");
    expect(scoreLabel(50)).toBe("Good start, needs work");
  });
  it("calls below 50 needing major improvements", () => {
    expect(scoreLabel(49)).toBe("Needs major improvements");
  });
});

describe("clampScore", () => {
  it("keeps scores between 0 and 100", () => {
    expect(clampScore(140)).toBe(100);
    expect(clampScore(-5)).toBe(0);
    expect(clampScore(Number.NaN)).toBe(0);
  });
});

describe("roleQuestion", () => {
  it("asks freshers for their target job role", () => {
    expect(isFresher("Student or fresher")).toBe(true);
    expect(roleQuestion("Student or fresher").label).toBe("Which job role are you targeting?");
  });
  it("asks experienced people for their previous job role", () => {
    expect(isFresher("1–3 years")).toBe(false);
    expect(roleQuestion("4–8 years").label).toBe("What was your previous job role?");
  });
});

describe("addSkills", () => {
  it("splits on commas, trims and skips duplicates", () => {
    expect(addSkills(["Excel"], " python, excel ,  SQL ")).toEqual(["Excel", "python", "SQL"]);
  });
  it("stops at the skill limit", () => {
    const many = Array.from({ length: MAX_SKILLS }, (_, i) => `s${i}`);
    expect(addSkills(many, "extra")).toHaveLength(MAX_SKILLS);
  });
});

describe("collectDetails", () => {
  it("sends only the filled-in boxes the user was shown", () => {
    expect(
      collectDetails({ skills: "  Python, SQL ", projects: "   ", education: "B.Com 2025" }, [
        "skills",
        "projects",
      ]),
    ).toEqual([{ field: "skills", text: "Python, SQL" }]);
  });
  it("caps each detail at the size limit", () => {
    const [d] = collectDetails({ achievements: "a".repeat(MAX_DETAIL_CHARS + 50) }, [
      "achievements",
    ]);
    expect(d?.text).toHaveLength(MAX_DETAIL_CHARS);
  });
});
