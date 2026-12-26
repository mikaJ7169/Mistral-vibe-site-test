import { describe, expect, it } from "vitest";
import { getMission, getMissionLog, getSector, missionSteps, missions, sectors } from "@/lib/missions";
import { getNextTabIndex } from "@/lib/tabs";

describe("mission data", () => {
  it("keeps every allowed mission compatible with its sector", () => {
    sectors.forEach((sector) => {
      expect(sector.allowedMissions.length).toBeGreaterThan(0);
      sector.allowedMissions.forEach((missionId) => expect(missions.some((mission) => mission.id === missionId)).toBe(true));
    });
  });

  it("disables aerial inspection in the hospital scenario", () => {
    expect(getSector("hopital").allowedMissions).not.toContain("inspection");
    expect(getSector("site-industriel").allowedMissions).toContain("inspection");
  });

  it("provides one log for each of the five sequential steps", () => {
    const sector = getSector("entrepot");
    const mission = getMission("transport");
    expect(missionSteps).toHaveLength(5);
    const logs = missionSteps.map((_, index) => getMissionLog(sector, mission, index));
    expect(new Set(logs).size).toBe(5);
    expect(logs[4]).toContain("Validation humaine requise");
  });
});

describe("tab keyboard navigation", () => {
  it("wraps arrows and supports Home and End", () => {
    expect(getNextTabIndex("ArrowRight", 2, 3)).toBe(0);
    expect(getNextTabIndex("ArrowLeft", 0, 3)).toBe(2);
    expect(getNextTabIndex("Home", 2, 3)).toBe(0);
    expect(getNextTabIndex("End", 0, 3)).toBe(2);
    expect(getNextTabIndex("Enter", 1, 3)).toBe(1);
  });
});
