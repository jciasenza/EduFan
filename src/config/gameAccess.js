export const freeDemoLevelLimits = {
  "math-addition": 1,
  "first-words": 1,
};

const achievementKeys = {
  first_level: "firstGame",
  three_categories: "categoryExplorer",
  "25_points": "pointCollector",
  five_games: "gameCollector",
  ten_levels: "levelCollector",
  "100_points": "hundredPoints",
};

export function getAchievementTitles(translations) {
  const achievements = translations.progressPage?.achievements || {};
  return Object.fromEntries(
    Object.entries(achievementKeys).map(([id, key]) => [
      id,
      achievements[key]?.title || id,
    ]),
  );
}

export function getUnlockRequirementText({
  points = 0,
  achievement,
  isSubscriber = true,
}, t, achievementTitles) {
  const achievementTitle = achievement ? achievementTitles[achievement] : "";
  if (Number(points) > 0 && achievementTitle) {
    const key = isSubscriber
      ? "unlockAtPointsOrAchievement"
      : "plusUnlockAtPointsOrAchievement";
    return t[key]
      ?.replace("{points}", points)
      .replace("{achievement}", achievementTitle);
  }
  if (achievementTitle) {
    const key = isSubscriber ? "unlockAtAchievement" : "plusUnlockAtAchievement";
    return t[key]?.replace("{achievement}", achievementTitle);
  }
  if (Number(points) > 0) {
    const key = isSubscriber ? "unlockAtPoints" : "plusUnlockAtPoints";
    return t[key]?.replace("{points}", points);
  }
  return "";
}

export function sortUnlockEntries(entries, isLocked, getUnlockPoints) {
  return [...entries].sort((left, right) => {
    const lockOrder = Number(isLocked(left)) - Number(isLocked(right));
    if (lockOrder) return lockOrder;

    const pointOrder = (Number(getUnlockPoints(left)) || 0)
      - (Number(getUnlockPoints(right)) || 0);
    if (pointOrder) return pointOrder;

    return (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0);
  });
}

export function canAccessEntry({
  isSubscriber,
  points,
  requiredPoints = 0,
  alternateAchievements = [],
  earnedAchievements = [],
  hasDemo = false,
  isLoading = false,
  pointsSyncError = false,
}) {
  if (isLoading) return false;
  if (!isSubscriber) return hasDemo;
  if (pointsSyncError) return false;
  return Number(points) >= Number(requiredPoints)
    || alternateAchievements.some((achievement) => earnedAchievements.includes(achievement));
}

export function canAccessGameEntry({
  game,
  category,
  categoryHasDemo = false,
  ...access
}) {
  if (!game || !category) return false;

  return canAccessEntry({
    ...access,
    requiredPoints: category.unlockPoints,
    alternateAchievements: category.unlockAchievement
      ? [category.unlockAchievement]
      : [],
    hasDemo: categoryHasDemo,
  }) && canAccessEntry({
    ...access,
    requiredPoints: game.unlockPoints,
    alternateAchievements: game.unlockAchievement
      ? [game.unlockAchievement]
      : [],
    hasDemo: game.freeDemoMaxLevel > 0,
  });
}

export function needsAchievementDataForAccess(entries, points) {
  return entries.some((entry) => (
    entry?.unlockAchievement
    && Number(points) < (Number(entry.unlockPoints) || 0)
  ));
}
