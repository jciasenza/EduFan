import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Card,
  LinearProgress,
  Typography,
} from "@mui/material";
import { EmojiEvents, Refresh } from "@mui/icons-material";
import supabase from "../../lib/supabaseClient";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import AppButton from "../../components/ui/AppButton";
import Loading from "../../components/ui/Loading";
import { canAccessGameEntry } from "../../config/gameAccess";
import "./ProgressPage.css";

export default function ProgressPage() {
  const { user, isSubscriber } = useAuth();
  const { language, translations } = useLanguage();
  const t = translations.progressPage || {};
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => setRetryCount((count) => count + 1), []);

  useEffect(() => {
    let active = true;
    const loadSummary = async () => {
      setLoading(true);
      setError("");

      if (!supabase || !user) {
        setError(t.loadError);
        setLoading(false);
        return;
      }

      try {
        const [profileResult, progressResult, gamesResult, categoriesResult, contentResult] = await Promise.all([
          supabase
            .from("profiles")
            .select("total_points")
            .eq("id", user.id)
            .single(),
          supabase
            .from("user_game_progress")
            .select("game_id, volume, highest_completed_level"),
          supabase
            .from("games")
            .select("id, category_id, title_es, title_en, unlock_points, unlock_achievement, free_demo_max_level, sort_order")
            .eq("is_published", true),
          supabase
            .from("game_categories")
            .select("id, title_es, title_en, unlock_points, unlock_achievement, sort_order")
            .eq("is_published", true),
          supabase
            .from("game_content")
            .select("game_id, volume, level")
            .eq("language", language)
            .eq("is_published", true),
        ]);

        const failedResult = [
          profileResult,
          progressResult,
          gamesResult,
          categoriesResult,
          contentResult,
        ].find((result) => result.error);
        if (failedResult?.error) throw failedResult.error;

        const maxLevels = new Map();
        contentResult.data.forEach(({ game_id: gameId, volume, level }) => {
          const key = `${gameId}:${volume}`;
          maxLevels.set(key, Math.max(maxLevels.get(key) || 0, level));
        });

        const progressRows = progressResult.data || [];
        const startedRows = progressRows.filter((row) => row.highest_completed_level > 0);
        const completedRows = startedRows.filter((row) => {
          const key = `${row.game_id}:${row.volume}`;
          const maxLevel = maxLevels.get(key);
          return maxLevel > 0 && row.highest_completed_level >= maxLevel;
        });
        const catalogGames = gamesResult.data || [];
        const gameById = new Map(catalogGames.map((game) => [game.id, game]));
        const categories = categoriesResult.data || [];
        const categoryById = new Map(
          categories.map((category) => [category.id, category]),
        );
        const exploredCategoryIds = new Set(
          startedRows
            .map((row) => gameById.get(row.game_id)?.category_id)
            .filter(Boolean),
        );
        const localizedCategoryNames = Array.from(exploredCategoryIds)
          .map((categoryId) => {
            const category = categoryById.get(categoryId);
            return category
              ? category[language === "es" ? "title_es" : "title_en"]
              : null;
          })
          .filter(Boolean);
        const gameProgress = startedRows
          .map((row) => {
            const game = gameById.get(row.game_id);
            const maxLevel = maxLevels.get(`${row.game_id}:${row.volume}`) || 0;
            if (!game) return null;
            return {
              id: `${row.game_id}:${row.volume}`,
              title: game[language === "es" ? "title_es" : "title_en"],
              level: row.highest_completed_level,
              maxLevel,
              completed: maxLevel > 0 && row.highest_completed_level >= maxLevel,
            };
          })
          .filter(Boolean)
          .sort((left, right) => left.title.localeCompare(right.title));

        const totalPoints = Number(profileResult.data.total_points) || 0;
        const summaryData = {
          points: totalPoints,
          startedGames: new Set(startedRows.map((row) => row.game_id)).size,
          completedGames: new Set(completedRows.map((row) => row.game_id)).size,
          completedLevels: progressRows.reduce(
            (total, row) => total + row.highest_completed_level,
            0,
          ),
          exploredCategories: localizedCategoryNames,
          gameProgress,
        };
        const earnedAchievementIds = getEarnedAchievementIds(summaryData);
        const unlockedCategories = categories
          .filter((category) => (
            totalPoints >= (Number(category.unlock_points) || 0)
            || (
              category.unlock_achievement
              && earnedAchievementIds.includes(category.unlock_achievement)
            )
          ))
          .sort((left, right) => (
            (Number(left.unlock_points) || 0) - (Number(right.unlock_points) || 0)
            || (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0)
          ))
          .map((category) => category[language === "es" ? "title_es" : "title_en"])
          .filter(Boolean);
        const demoCategoryIds = new Set(
          catalogGames
            .filter((game) => Number(game.free_demo_max_level) > 0)
            .map((game) => game.category_id),
        );
        const unlockedGames = catalogGames
          .filter((game) => canAccessGameEntry({
            game: {
              unlockPoints: Number(game.unlock_points) || 0,
              unlockAchievement: game.unlock_achievement || null,
              freeDemoMaxLevel: Number(game.free_demo_max_level) || 0,
            },
            category: categoryById.get(game.category_id)
              ? {
                unlockPoints: Number(categoryById.get(game.category_id).unlock_points) || 0,
                unlockAchievement: categoryById.get(game.category_id).unlock_achievement || null,
              }
              : null,
            categoryHasDemo: demoCategoryIds.has(game.category_id),
            isSubscriber,
            points: totalPoints,
            earnedAchievements: earnedAchievementIds,
          }))
          .sort((left, right) => (
            (Number(left.unlock_points) || 0) - (Number(right.unlock_points) || 0)
            || (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0)
          ))
          .map((game) => ({
            id: game.id,
            title: game[language === "es" ? "title_es" : "title_en"],
          }))
          .filter((game) => game.title);

        if (active) {
          setSummary({
            ...summaryData,
            earnedAchievementIds,
            unlockedCategories,
            unlockedGames,
          });
        }
      } catch (loadError) {
        console.error("Could not load subscriber progress summary:", loadError);
        if (active) setError(t.loadError);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSummary();
    return () => { active = false; };
  }, [isSubscriber, language, retryCount, t.loadError, user]);

  if (loading) return <Loading message={t.loading} />;

  if (error) {
    return (
      <main className="progress-page">
        <Alert
          severity="error"
          role="alert"
          action={
            <AppButton
              variant="secondary"
              size="small"
              onClick={retry}
              startIcon={<Refresh />}
            >
              {t.retry}
            </AppButton>
          }
        >
          {error}
        </Alert>
      </main>
    );
  }

  const achievements = [
    {
      key: "firstGame",
      unlocked: summary.earnedAchievementIds.includes("first_level"),
      progress: Math.min(summary.startedGames, 1),
      target: 1,
    },
    {
      key: "categoryExplorer",
      unlocked: summary.earnedAchievementIds.includes("three_categories"),
      progress: Math.min(summary.exploredCategories.length, 3),
      target: 3,
    },
    {
      key: "pointCollector",
      unlocked: summary.earnedAchievementIds.includes("25_points"),
      progress: Math.min(summary.points, 25),
      target: 25,
    },
    {
      key: "gameCollector",
      unlocked: summary.earnedAchievementIds.includes("five_games"),
      progress: Math.min(summary.startedGames, 5),
      target: 5,
    },
    {
      key: "levelCollector",
      unlocked: summary.earnedAchievementIds.includes("ten_levels"),
      progress: Math.min(summary.completedLevels, 10),
      target: 10,
    },
    {
      key: "hundredPoints",
      unlocked: summary.earnedAchievementIds.includes("100_points"),
      progress: Math.min(summary.points, 100),
      target: 100,
    },
  ];
  const sortedAchievements = [...achievements].sort(
    (left, right) => Number(right.unlocked) - Number(left.unlocked),
  );
  const metrics = [
    { key: "points", value: summary.points },
    { key: "startedGames", value: summary.startedGames },
    { key: "completedGames", value: summary.completedGames },
    { key: "completedLevels", value: summary.completedLevels },
    { key: "categories", value: summary.exploredCategories.length },
    { key: "unlockedCategories", value: summary.unlockedCategories.length },
    { key: "unlockedGames", value: summary.unlockedGames.length },
    { key: "earnedAchievements", value: summary.earnedAchievementIds.length },
  ];

  return (
    <main className="progress-page">
      <header className="progress-heading">
        <Typography component="h1" variant="h2">{t.title}</Typography>
        <Typography>{t.description}</Typography>
      </header>

      <section className="progress-summary" aria-label={t.summaryTitle}>
        {metrics.map(({ key, value }) => (
          <Card className="progress-metric" key={key} component="article">
            <Typography component="h2">{t.metrics[key]}</Typography>
            <strong>{value}</strong>
          </Card>
        ))}
      </section>

      <section
        className="progress-categories progress-unlocked-categories"
        aria-labelledby="unlocked-categories-title"
      >
        <Typography component="h2" id="unlocked-categories-title">
          {t.unlockedCategoriesTitle}
        </Typography>
        {summary.unlockedCategories.length ? (
          <ul>
            {summary.unlockedCategories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        ) : (
          <Typography>{t.noUnlockedCategories}</Typography>
        )}
      </section>

      <section
        className="progress-categories progress-unlocked-games"
        aria-labelledby="unlocked-games-title"
      >
        <Typography component="h2" id="unlocked-games-title">
          {t.unlockedGamesTitle}
        </Typography>
        {summary.unlockedGames.length ? (
          <ul>
            {summary.unlockedGames.map((game) => (
              <li key={game.id}>{game.title}</li>
            ))}
          </ul>
        ) : (
          <Typography>{t.noUnlockedGames}</Typography>
        )}
      </section>

      <section className="progress-achievements" aria-labelledby="achievement-title">
        <Typography component="h2" id="achievement-title">{t.achievementsTitle}</Typography>
        <div className="progress-achievement-grid">
          {sortedAchievements.map(({ key, unlocked, progress, target }) => (
            <Card
              className={`progress-achievement${unlocked ? " is-unlocked" : ""}`}
              component="article"
              key={key}
            >
              <span className="progress-achievement-icon">
                <EmojiEvents aria-hidden="true" />
              </span>
              <div>
                <Typography component="h3">{t.achievements[key]?.title}</Typography>
                <Typography>{t.achievements[key]?.description}</Typography>
                {!unlocked && (
                  <LinearProgress
                    variant="determinate"
                    value={(progress / target) * 100}
                    aria-label={t.achievementProgress}
                  />
                )}
              </div>
              <strong>{unlocked ? t.unlocked : t.locked}</strong>
            </Card>
          ))}
        </div>
      </section>

      <section className="progress-games" aria-labelledby="progress-games-title">
        <Typography component="h2" id="progress-games-title">{t.gamesTitle}</Typography>
        {summary.gameProgress.length ? (
          <div className="progress-game-list">
            {summary.gameProgress.map((game) => (
              <Card className="progress-game" component="article" key={game.id}>
                <div>
                  <Typography component="h3">{game.title}</Typography>
                  <Typography>
                    {t.levelLabel} {game.level}{game.maxLevel ? ` / ${game.maxLevel}` : ""}
                  </Typography>
                </div>
                <LinearProgress
                  variant="determinate"
                  value={game.maxLevel
                    ? Math.min((game.level / game.maxLevel) * 100, 100)
                    : 0}
                  aria-label={t.gameProgress}
                />
                {game.completed && <strong>{t.completed}</strong>}
              </Card>
            ))}
          </div>
        ) : (
          <Typography>{t.noGames}</Typography>
        )}
      </section>

      <section className="progress-categories" aria-labelledby="explored-categories-title">
        <Typography component="h2" id="explored-categories-title">{t.categoriesTitle}</Typography>
        {summary.exploredCategories.length ? (
          <ul>
            {summary.exploredCategories.map((category) => <li key={category}>{category}</li>)}
          </ul>
        ) : (
          <Typography>{t.noCategories}</Typography>
        )}
      </section>
    </main>
  );
}

function getEarnedAchievementIds(summary) {
  const achievements = [];
  if (summary.startedGames >= 1) achievements.push("first_level");
  if (summary.exploredCategories.length >= 3) achievements.push("three_categories");
  if (summary.points >= 25) achievements.push("25_points");
  if (summary.startedGames >= 5) achievements.push("five_games");
  if (summary.completedLevels >= 10) achievements.push("ten_levels");
  if (summary.points >= 100) achievements.push("100_points");
  return achievements;
}
