import { describe, it, expect, vi, afterEach } from "vitest";
import { api, teamLogoUrl } from "./mlb";

afterEach(() => vi.restoreAllMocks());

function captureUrl() {
  const spy = vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) });
  vi.stubGlobal("fetch", spy);
  return () => new URL(spy.mock.calls[0][0] as string);
}

describe("api.daySchedule", () => {
  it("requests probable pitcher season stats", async () => {
    const url = captureUrl();
    await api.daySchedule({ date: "2026-07-23", sportId: 1 });
    const hydrate = url().searchParams.get("hydrate") ?? "";
    expect(hydrate).toContain("probablePitcher(stats(group=pitching,type=season))");
    expect(hydrate).toContain("linescore");
    expect(hydrate).toContain("decisions");
    expect(url().searchParams.get("date")).toBe("2026-07-23");
  });
});

describe("api.schedule", () => {
  it("keeps its lean hydrate so range callers are not inflated", async () => {
    const url = captureUrl();
    await api.schedule({ teamId: 116, startDate: "2026-04-01", endDate: "2026-09-30" });
    expect(url().searchParams.get("hydrate")).toBe("team,linescore,probablePitcher,decisions");
  });
});

describe("teamLogoUrl", () => {
  it("uses MLB's logo CDN for teams it hosts", () => {
    expect(teamLogoUrl(116)).toBe("https://www.mlbstatic.com/team-logos/116.svg");
    expect(teamLogoUrl("672")).toBe("https://www.mlbstatic.com/team-logos/672.svg");
  });

  // MLB's CDN 404s for every Australian Baseball League club, so those come
  // from each club's own site instead.
  it.each([
    [4064, "adelaidegiants.com.au"],
    [4065, "brisbanebandits.com.au"],
    [4068, "perthheat.com.au"],
    [4069, "sydneybluesox.com.au"],
  ])("falls back to the club's own logo for ABL team %i", (id, host) => {
    expect(teamLogoUrl(id)).toBe(`https://${host}/favicon/${host}.png`);
    expect(teamLogoUrl(String(id))).toBe(`https://${host}/favicon/${host}.png`);
  });
});
