import { afterEach, describe, expect, it, vi } from "vitest";
import { calculateStreak, getLevelFromXP, getLevelTitle, getXPProgress } from "./gamification";

describe("getLevelFromXP", () => {
  it.each([
    [0, 1],
    [99, 1],
    [100, 2],
    [39999, 19],
    [40000, 20],
    [50000, 20],
  ])("maps %i XP to level %i", (xp, level) => {
    expect(getLevelFromXP(xp)).toBe(level);
  });
});

describe("getXPProgress", () => {
  it("counts progress relative to the start of the current level", () => {
    expect(getXPProgress(100)).toEqual({ current: 0, required: 200, percentage: 0 });
    expect(getXPProgress(200)).toEqual({ current: 100, required: 200, percentage: 50 });
  });

  it("caps progress at 100 percent beyond the final level", () => {
    expect(getXPProgress(40000).percentage).toBe(0);
    expect(getXPProgress(50000).percentage).toBe(100);
  });
});

it("keeps the last title for levels beyond the list", () => {
  expect(getLevelTitle(1)).toBe("Newcomer");
  expect(getLevelTitle(20)).toBe("Ascended");
  expect(getLevelTitle(21)).toBe("Ascended");
});

describe("calculateStreak", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["2026-01-03T10:00:00Z", 1],
    ["2026-01-02T12:00:00Z", 1],
    ["2026-01-01T12:00:01Z", 1],
    ["2026-01-01T12:00:00Z", 0],
  ])("returns the expected streak flag for activity at %s", (lastActive, expected) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-03T12:00:00Z"));
    expect(calculateStreak(lastActive)).toBe(expected);
  });
});
