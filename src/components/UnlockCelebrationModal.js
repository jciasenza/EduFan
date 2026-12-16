import React, { useEffect, useRef, useState } from "react";
import {
  AutoAwesome,
  EmojiEvents,
} from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import {
  canAccessEntry,
  canAccessGameEntry,
  getAchievementTitles,
} from "../config/gameAccess";
import { getNewlyUnlockedItems } from "../config/unlockCelebration";
import { useAuth } from "../context/AuthContext";
import { useGameCatalog } from "../context/GameCatalogContext";
import { useLanguage } from "../context/LanguageContext";
import "./UnlockCelebrationModal.css";

const unlockTypes = ["categories", "games", "achievements"];

export default function UnlockCelebrationModal() {
  const {
    user,
    loading: authLoading,
    points,
    pointsLoading,
    pointsSyncError,
    isSubscriber,
    subscriptionLoading,
    subscriptionError,
    achievements,
    achievementsLoading,
    achievementsError,
  } = useAuth();
  const {
    categories,
    games,
    loading: catalogLoading,
    error: catalogError,
  } = useGameCatalog();
  const { language, translations } = useLanguage();
  const { pathname } = useLocation();
  const t = translations.home || {};
  const achievementTitles = getAchievementTitles(translations);
  const [unlocks, setUnlocks] = useState(null);
  const previousSnapshot = useRef(null);
  const pendingUnlocks = useRef(null);
  const focusReturnTarget = useRef(null);

  useEffect(() => {
    if (!user || authLoading) {
      previousSnapshot.current = null;
      pendingUnlocks.current = null;
      setUnlocks(null);
      return;
    }

    if (
      subscriptionLoading
      || pointsLoading
      || achievementsLoading
      || catalogLoading
      || catalogError
      || subscriptionError
      || (isSubscriber && (pointsSyncError || achievementsError))
    ) {
      return;
    }

    const earnedAchievements = isSubscriber ? achievements : [];
    const categoryHasDemo = (categoryId) => games.some((game) => (
      game.category_id === categoryId && game.freeDemoMaxLevel > 0
    ));
    const snapshot = {
      categories: categories
        .filter((category) => canAccessEntry({
          isSubscriber,
          points,
          requiredPoints: category.unlockPoints,
          alternateAchievements: category.unlockAchievement
            ? [category.unlockAchievement]
            : [],
          earnedAchievements,
          hasDemo: categoryHasDemo(category.id),
          pointsSyncError,
        }))
        .map((category) => category.id),
      games: games
        .filter((game) => canAccessGameEntry({
          game,
          category: categories.find(({ id }) => id === game.category_id),
          categoryHasDemo: categoryHasDemo(game.category_id),
          isSubscriber,
          points,
          earnedAchievements,
          pointsSyncError,
        }))
        .map((game) => game.id),
      achievements: earnedAchievements,
    };

    const previous = previousSnapshot.current;
    if (previous?.userId !== user.id) {
      previousSnapshot.current = { userId: user.id, unlocks: snapshot };
      pendingUnlocks.current = null;
      setUnlocks(null);
      return;
    }

    const newlyUnlocked = getNewlyUnlockedItems(previous.unlocks, snapshot);
    previousSnapshot.current = { userId: user.id, unlocks: snapshot };

    if (unlockTypes.some((type) => newlyUnlocked[type].length > 0)) {
      pendingUnlocks.current = mergeUnlocks(
        pendingUnlocks.current,
        newlyUnlocked,
      );
    }

    if (!pathname.startsWith("/juegos/") && pendingUnlocks.current) {
      const pending = pendingUnlocks.current;
      pendingUnlocks.current = null;
      const activeElement = document.activeElement;
      focusReturnTarget.current = activeElement instanceof HTMLElement
        && activeElement !== document.body
        ? activeElement
        : null;
      focusReturnTarget.current?.blur();
      setUnlocks((current) => mergeUnlocks(current, pending));
    }
  }, [
    achievements,
    achievementsError,
    achievementsLoading,
    authLoading,
    catalogError,
    catalogLoading,
    categories,
    games,
    isSubscriber,
    points,
    pointsLoading,
    pointsSyncError,
    pathname,
    subscriptionError,
    subscriptionLoading,
    user,
  ]);

  const close = () => setUnlocks(null);
  const restoreFocus = () => {
    if (focusReturnTarget.current?.isConnected) {
      focusReturnTarget.current.focus();
    }
    focusReturnTarget.current = null;
  };
  const categoryNames = getLocalizedNames(unlocks?.categories, categories, language);
  const gameNames = getLocalizedNames(unlocks?.games, games, language);
  const achievementNames = (unlocks?.achievements || []).map((id) => ({
    id,
    name: achievementTitles[id] || id,
  }));

  return (
    <Dialog
      open={Boolean(unlocks)}
      onClose={close}
      aria-labelledby="unlock-celebration-title"
      className="unlock-celebration-dialog"
      maxWidth="sm"
      fullWidth
      disableRestoreFocus
      TransitionProps={{ onExited: restoreFocus }}
    >
      {unlocks && (
        <div className="unlock-celebration-confetti" aria-hidden="true">
          {Array.from({ length: 36 }, (_, index) => (
            <span
              key={index}
              style={{
                "--i": index,
                left: `${(index * 37 + 11) % 100}%`,
              }}
            />
          ))}
        </div>
      )}
      <DialogTitle id="unlock-celebration-title" className="unlock-celebration-title">
        <span className="unlock-celebration-icon" aria-hidden="true">
          <EmojiEvents />
        </span>
        {t.unlockDialogTitle}
      </DialogTitle>
      <DialogContent dividers>
        <Typography className="unlock-celebration-description">
          {t.unlockDialogDescription}
        </Typography>
        {categoryNames.length > 0 && (
          <UnlockList
            type="categories"
            icon={<AutoAwesome aria-hidden="true" />}
            title={t.unlockedCategoriesTitle}
            items={categoryNames}
          />
        )}
        {gameNames.length > 0 && (
          <UnlockList
            type="games"
            icon={<AutoAwesome aria-hidden="true" />}
            title={t.unlockedGamesTitle}
            items={gameNames}
          />
        )}
        {achievementNames.length > 0 && (
          <UnlockList
            type="achievements"
            icon={<EmojiEvents aria-hidden="true" />}
            title={t.unlockedAchievementsTitle}
            items={achievementNames}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={close}
          variant="contained"
          startIcon={<AutoAwesome />}
          autoFocus
        >
          {t.closeUnlockDialog}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function UnlockList({ type, icon, title, items }) {
  return (
    <section className={`unlock-celebration-section unlock-celebration-section--${type}`}>
      <Typography component="h3">
        {icon}
        {title}
      </Typography>
      <ul>
        {items.map(({ id, name }) => <li key={id}>{name}</li>)}
      </ul>
    </section>
  );
}

function getLocalizedNames(ids = [], entries, language) {
  return ids.map((id) => {
    const entry = entries.find((item) => item.id === id);
    return {
      id,
      name: entry?.[language === "es" ? "title_es" : "title_en"] || entry?.title || id,
    };
  });
}

function mergeUnlocks(current, additions) {
  return Object.fromEntries(unlockTypes.map((type) => [
    type,
    Array.from(new Set([
      ...(current?.[type] || []),
      ...(additions?.[type] || []),
    ])),
  ]));
}

