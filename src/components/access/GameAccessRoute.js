import React from "react";
import { Alert } from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useGameCatalog } from "../../context/GameCatalogContext";
import { useLanguage } from "../../context/LanguageContext";
import {
  canAccessGameEntry,
  getAchievementTitles,
  getUnlockRequirementText,
  needsAchievementDataForAccess,
} from "../../config/gameAccess";
import Loading from "../ui/Loading";

export default function GameAccessRoute({ gameId, Component, requireSubscription = false }) {
  const { translations } = useLanguage();
  const t = translations.plusPage || {};
  const homeT = translations.home || {};
  const achievementTitles = getAchievementTitles(translations);
  const {
    loading: authLoading,
    points,
    pointsLoading,
    pointsSyncError,
    isSubscriber,
    achievements,
    achievementsInitialized,
    achievementsError,
    subscriptionLoading,
    subscriptionError,
  } = useAuth();
  const {
    categories,
    games,
    loading: catalogLoading,
    error: catalogError,
  } = useGameCatalog();

  if (
    authLoading
    || subscriptionLoading
    || (!requireSubscription && catalogLoading)
  ) {
    return <Loading />;
  }

  if (subscriptionError) {
    return (
      <Alert severity="error" role="alert">
        {t.subscriptionError}
      </Alert>
    );
  }

  if (requireSubscription) {
    if (!isSubscriber) return <Navigate to="/plus" replace />;
    return (
      <React.Suspense fallback={<Loading />}>
        <Component />
      </React.Suspense>
    );
  }

  if (catalogError) {
    return <Alert severity="error" role="alert">{catalogError}</Alert>;
  }

  const game = games.find((entry) => entry.id === gameId);
  if (!game) {
    return <Alert severity="error" role="alert">{homeT.catalogError}</Alert>;
  }
  if (!isSubscriber && !(Number(game?.freeDemoMaxLevel) > 0)) {
    return <Navigate to="/plus" replace />;
  }
  const category = categories.find((entry) => entry.id === game?.category_id);
  if (!category) {
    return <Alert severity="error" role="alert">{homeT.catalogError}</Alert>;
  }
  const accessEntries = [category, game];
  const needsPoints = isSubscriber && accessEntries.some(
    (entry) => Number(entry.unlockPoints) > 0,
  );
  if (needsPoints && pointsLoading) return <Loading />;
  if (needsPoints && pointsSyncError) {
    return <Alert severity="error" role="alert">{t.pointsSyncError}</Alert>;
  }
  const needsAchievements = isSubscriber
    && needsAchievementDataForAccess(accessEntries, points);
  if (needsAchievements && !achievementsInitialized) return <Loading />;
  if (needsAchievements && achievementsError) {
    return <Alert severity="error" role="alert">{homeT.achievementSyncError}</Alert>;
  }
  const canAccess = canAccessGameEntry({
    game,
    category,
    categoryHasDemo: games.some((entry) => (
      entry.category_id === category?.id && entry.freeDemoMaxLevel > 0
    )),
    isSubscriber,
    points,
    earnedAchievements: achievements,
    pointsSyncError: needsPoints && pointsSyncError,
  });
  if (!canAccess) {
    if (!isSubscriber) return <Navigate to="/plus" replace />;
    const categoryRule = getUnlockRequirementText({
      points: category?.unlockPoints,
      achievement: category?.unlockAchievement,
      isSubscriber,
    }, homeT, achievementTitles);
    const gameRule = getUnlockRequirementText({
      points: game?.unlockPoints,
      achievement: game?.unlockAchievement,
      isSubscriber,
    }, homeT, achievementTitles);
    const rules = categoryRule === gameRule
      ? [gameRule]
      : [
        categoryRule && homeT.categoryUnlockRule?.replace("{rule}", categoryRule),
        gameRule && homeT.gameUnlockRule?.replace("{rule}", gameRule),
      ].filter(Boolean);
    return (
      <Alert severity="info" role="status">
        {rules.join(". ")}{" "}
        <Link to="/mi-progreso">{t.viewProgress}</Link>
      </Alert>
    );
  }

  return (
    <React.Suspense fallback={<Loading />}>
      <Component />
    </React.Suspense>
  );
}
