import {
  canAccessEntry,
  canAccessGameEntry,
  freeDemoLevelLimits,
  getUnlockRequirementText,
  needsAchievementDataForAccess,
  sortUnlockEntries,
} from "./gameAccess";

describe("canAccessEntry", () => {
  it("limits the demo to the two selected games and one level each", () => {
    expect(freeDemoLevelLimits).toEqual({
      "math-addition": 1,
      "first-words": 1,
    });

  });

  it("allows demo games without a subscription", () => {
    expect(canAccessEntry({ isSubscriber: false, hasDemo: true })).toBe(true);
    expect(canAccessEntry({ isSubscriber: false, hasDemo: false })).toBe(false);
    expect(canAccessEntry({
      isSubscriber: false,
      hasDemo: true,
      pointsSyncError: true,
    })).toBe(true);
  });

  it("unlocks subscriber content at its point threshold", () => {
    expect(canAccessEntry({
      isSubscriber: true,
      points: 19,
      requiredPoints: 20,
    })).toBe(false);
    expect(canAccessEntry({
      isSubscriber: true,
      points: 20,
      requiredPoints: 20,
    })).toBe(true);
  });

  it("allows an earned achievement as an alternative to points", () => {
    expect(canAccessEntry({
      isSubscriber: true,
      points: 0,
      requiredPoints: 20,
      alternateAchievements: ["three_categories"],
      earnedAchievements: ["three_categories"],
    })).toBe(true);
    expect(canAccessEntry({
      isSubscriber: true,
      points: 0,
      requiredPoints: 20,
      alternateAchievements: ["three_categories"],
      earnedAchievements: [],
    })).toBe(false);
  });

  it("requires both category and game access for subscriber games", () => {
    const category = { unlockPoints: 20, unlockAchievement: "three_categories" };
    const game = { unlockPoints: 30, unlockAchievement: null, freeDemoMaxLevel: 0 };
    expect(canAccessGameEntry({
      isSubscriber: true,
      points: 0,
      category,
      game,
      earnedAchievements: ["three_categories"],
    })).toBe(false);
    expect(canAccessGameEntry({
      isSubscriber: true,
      points: 0,
      category,
      game: { ...game, unlockAchievement: "three_categories" },
      earnedAchievements: ["three_categories"],
    })).toBe(true);
  });

  it("fails closed while access data is loading or unavailable", () => {
    expect(canAccessEntry({
      isSubscriber: true,
      points: 100,
      requiredPoints: 0,
      isLoading: true,
    })).toBe(false);
    expect(canAccessEntry({
      isSubscriber: true,
      points: 100,
      requiredPoints: 0,
      pointsSyncError: true,
    })).toBe(false);
  });
});

describe("getUnlockRequirementText", () => {
  const translations = {
    unlockAtPointsOrAchievement: "Unlock at {points} or with {achievement}",
    plusUnlockAtPointsOrAchievement: "With Plus: unlock at {points} or with {achievement}",
    unlockAtAchievement: "Unlock with {achievement}",
    plusUnlockAtAchievement: "With Plus: unlock with {achievement}",
    unlockAtPoints: "Unlock at {points}",
    plusUnlockAtPoints: "With Plus: unlock at {points}",
  };
  const achievementTitles = { first_level: "First big step" };

  it("shows points and the alternate achievement in the current language", () => {
    expect(getUnlockRequirementText({
      points: 10,
      achievement: "first_level",
      isSubscriber: true,
    }, translations, achievementTitles)).toBe("Unlock at 10 or with First big step");
  });

  it("indicates that achievement unlocks require Plus for non-subscribers", () => {
    expect(getUnlockRequirementText({
      points: 10,
      achievement: "first_level",
      isSubscriber: false,
    }, translations, achievementTitles)).toBe(
      "With Plus: unlock at 10 or with First big step",
    );
  });
});

describe("sortUnlockEntries", () => {
  it("places unlocked entries first and sorts each group by points", () => {
    const entries = [
      { id: "locked-20", points: 20, sort_order: 1 },
      { id: "unlocked-50", points: 50, sort_order: 2 },
      { id: "locked-10", points: 10, sort_order: 3 },
      { id: "unlocked-0", points: 0, sort_order: 4 },
    ];

    expect(sortUnlockEntries(
      entries,
      (entry) => entry.id.startsWith("locked"),
      (entry) => entry.points,
    ).map(({ id }) => id)).toEqual([
      "unlocked-0",
      "unlocked-50",
      "locked-10",
      "locked-20",
    ]);
  });
});

describe("needsAchievementDataForAccess", () => {
  it("waits for achievements only when they can unlock an unmet requirement", () => {
    const game = { unlockPoints: 30, unlockAchievement: "first_level" };
    expect(needsAchievementDataForAccess([game], 20)).toBe(true);
    expect(needsAchievementDataForAccess([game], 30)).toBe(false);
    expect(needsAchievementDataForAccess([
      { unlockPoints: 30, unlockAchievement: null },
    ], 20)).toBe(false);
  });
});
