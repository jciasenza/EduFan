import React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  Typography,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { ArrowForward, Lock, Star } from "@mui/icons-material";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useGameCatalog } from "../../context/GameCatalogContext";
import {
  canAccessEntry,
  canAccessGameEntry,
  getAchievementTitles,
  getUnlockRequirementText,
  sortUnlockEntries,
} from "../../config/gameAccess";
import AppButton from "../../components/ui/AppButton";
import getCatalogIcon from "../../components/games/catalogIcons";
import Loading from "../../components/ui/Loading";
import "./Home.css";

export default function Home() {
  const { translations } = useLanguage();
  const t = translations.home || {};
  const achievementTitles = getAchievementTitles(translations);
  const {
    categories,
    games,
    loading: catalogLoading,
    error: catalogError,
    retry,
  } = useGameCatalog();
  const [searchParams] = useSearchParams();
  const {
    loading: authLoading,
    points,
    pointsLoading,
    pointsSyncError,
    isSubscriber,
    subscriptionLoading,
    achievements,
    achievementsLoading,
    achievementsError,
  } = useAuth();
  const selectedCategory = searchParams.get("category");
  const selectedCategoryData = categories.find(
    ({ id }) => id === selectedCategory,
  );
  const selectedGames = selectedCategoryData
    ? games.filter((game) => game.category_id === selectedCategoryData.id)
    : [];
  const selectedCategoryHasDemo = selectedGames.some(
    (game) => game.freeDemoMaxLevel > 0,
  );
  if (
    authLoading
    || subscriptionLoading
    || (isSubscriber && (pointsLoading || achievementsLoading))
  ) {
    return <Loading />;
  }

  if (isSubscriber && (pointsSyncError || achievementsError)) {
    return (
      <Alert severity="error" role="alert">
        {pointsSyncError ? t.pointsSyncError : t.achievementSyncError}
      </Alert>
    );
  }

  const isCategoryAccessible = (category, hasDemo) => canAccessEntry({
    isSubscriber,
    points,
    requiredPoints: category.unlockPoints,
    alternateAchievements: category.unlockAchievement
      ? [category.unlockAchievement]
      : [],
    earnedAchievements: achievements,
    hasDemo,
    pointsSyncError,
  });
  const isGameAccessible = (game, category, categoryHasDemo) => canAccessGameEntry({
    game,
    category,
    categoryHasDemo,
    isSubscriber,
    points,
    earnedAchievements: achievements,
    pointsSyncError,
  });

  const selectedCategoryLocked = Boolean(selectedCategoryData)
    && !isCategoryAccessible(selectedCategoryData, selectedCategoryHasDemo);

  if (selectedCategoryLocked) {
    return <Navigate to={isSubscriber ? "/mi-progreso" : "/plus"} replace />;
  }

  const orderedSelectedGames = sortUnlockEntries(
    selectedGames,
    (game) => !isGameAccessible(
      game,
      selectedCategoryData,
      selectedCategoryHasDemo,
    ),
    (game) => Math.max(
      Number(selectedCategoryData?.unlockPoints) || 0,
      Number(game.unlockPoints) || 0,
    ),
  ).sort((left, right) => Number(!left.route) - Number(!right.route));

  return (
    <main className="kids-home">
      {selectedCategoryData && (
        <>
          <section
            className={`category-scene category-scene--${selectedCategoryData.id}`}
          >
            <div className="category-scene-cloud category-scene-cloud--one" />
            <div className="category-scene-cloud category-scene-cloud--two" />
            <span className="category-scene-star category-scene-star--one">
              ★
            </span>
            <span className="category-scene-star category-scene-star--two">
              ✦
            </span>
            <div className="category-scene-character" aria-hidden="true">
              {categoryImageFiles[selectedCategoryData.id] &&
                process.env.REACT_APP_SUPABASE_URL && (
                  <img
                    className="game-category-image"
                    src={`${process.env.REACT_APP_SUPABASE_URL.replace(/\/$/, "")}/storage/v1/object/public/edufan-game-assets/categories/${categoryImageFiles[selectedCategoryData.id]}`}
                    alt=""
                    loading="lazy"
                    onError={(event) => event.currentTarget.remove()}
                  />
                )}
            </div>
            <div className="category-scene-title-wrap">
              <Typography component="h1" id="selected-category-title">
                {selectedCategoryData.title}
              </Typography>
              <span>
                {selectedCategoryData.description || t.categoryHeroSubtitle}
              </span>
            </div>
          </section>

          <Box
            className="category-games-section"
            component="section"
            aria-labelledby="category-games-title"
          >
            <Typography component="h2" id="category-games-title">
              {t.categoryGamesTitle}
            </Typography>
            <div className="available-games-grid">
              {orderedSelectedGames.map((game) => {
                const GameIcon = getCatalogIcon(game.icon);
                const coverImageUrl = getGameCoverUrl(game.id);
                const categoryIsLocked = !isCategoryAccessible(
                  selectedCategoryData,
                  selectedCategoryHasDemo,
                );
                const gameIsLocked = !canAccessEntry({
                  isSubscriber,
                  points,
                  requiredPoints: game.unlockPoints,
                  alternateAchievements: game.unlockAchievement
                    ? [game.unlockAchievement]
                    : [],
                  earnedAchievements: achievements,
                  hasDemo: game.freeDemoMaxLevel > 0,
                  pointsSyncError,
                });
                const isLocked = categoryIsLocked || gameIsLocked;
                const unlockDetails = getGameUnlockDetails(
                  game,
                  selectedCategoryData,
                  t,
                  achievementTitles,
                  isSubscriber,
                  pointsSyncError,
                  { categoryIsLocked, gameIsLocked },
                );
                const lockedLabel = unlockDetails.join(". ") || t.plusOnly;
                const cardClassName = [
                  "available-game-card",
                  `game-card-${game.color}`,
                  isLocked && "is-locked",
                  !game.route && "is-coming-soon",
                ].filter(Boolean).join(" ");
                const cardContent = (
                  <GameCardContent
                    Icon={GameIcon}
                    game={game}
                    coverImageUrl={coverImageUrl}
                    comingSoonLabel={!game.route && t.gameComingSoon}
                    locked={isLocked}
                    lockedLabel={lockedLabel}
                    unlockDetails={unlockDetails}
                  />
                );

                return (
                  <Card
                    className={cardClassName}
                    key={game.id}
                  >
                    {game.route ? (
                      <CardActionArea
                        component={Link}
                        to={isLocked
                          ? isSubscriber ? "/mi-progreso" : "/plus"
                          : game.route}
                        aria-label={isLocked
                          ? `${game.title}: ${lockedLabel}`
                          : game.title}
                      >
                        {cardContent}
                      </CardActionArea>
                    ) : (
                      cardContent
                    )}
                  </Card>
                );
              })}
            </div>
          </Box>
        </>
      )}

      {!selectedCategoryData && (
        <>
          <section className="hero-banner">
            <div className="hero-cloud cloud-one" />
            <div className="hero-cloud cloud-two" />
            <div className="hero-copy">
              <span className="hero-eyebrow">
                <Star fontSize="small" /> {t.eyebrow}
              </span>
              <Typography component="h1" variant="h2">
                {t.title}
              </Typography>
              <Typography className="hero-subtitle">{t.subtitle}</Typography>
              <AppButton
                className="hero-button"
                onClick={() => document.getElementById("game-categories-title")
                  ?.scrollIntoView({ behavior: "smooth" })}
                endIcon={<ArrowForward />}
              >
                {t.start}
              </AppButton>
            </div>
            <div className="hero-illustration" aria-hidden="true">
              <div className="rainbow">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="book">
                <img
                  className="home-logo"
                  src={`${process.env.PUBLIC_URL}/edufan-logo.png`}
                  alt=""
                />
              </div>
              <div className="pencil">✏️</div>
              <span className="floating-star star-a">★</span>
              <span className="floating-star star-b">★</span>
            </div>
          </section>

          {catalogLoading && <Loading message={t.catalogLoading} />}
          {catalogError && (
            <Alert
              severity="error"
              role="alert"
              action={
                <Button color="inherit" size="small" onClick={retry}>
                  {t.catalogRetry}
                </Button>
              }
            >
              {catalogError}
            </Alert>
          )}

          <section
            className="game-categories"
            aria-labelledby="game-categories-title"
          >
            <Typography
              id="game-categories-title"
              component="h2"
              className="game-categories-title"
            >
              {t.cardsTitle}
            </Typography>
            <div className="game-card-grid">
              {sortUnlockEntries(
                categories,
                (category) => !isCategoryAccessible(
                  category,
                  games.some((game) => (
                    game.category_id === category.id && game.freeDemoMaxLevel > 0
                  )),
                ),
                (category) => category.unlockPoints,
              ).map((category) => {
                const GameIcon = getCatalogIcon(category.icon);
                const categoryHasDemo = games.some((game) => (
                  game.category_id === category.id && game.freeDemoMaxLevel > 0
                ));
                const isLocked = !isCategoryAccessible(category, categoryHasDemo);
                const unlockDetails = isLocked ? getUnlockDetails(
                  category,
                  t,
                  achievementTitles,
                  isSubscriber,
                  pointsSyncError,
                ) : [];
                if (isLocked && !unlockDetails.length) unlockDetails.push(t.plusOnly);
                const lockedLabel = unlockDetails.join(". ");
                return (
                  <Card
                    className={`game-category-card game-card-${category.color}${isLocked ? " is-locked" : ""}`}
                    key={category.id}
                  >
                    <CardActionArea
                      component={Link}
                      to={isLocked
                        ? isSubscriber ? "/mi-progreso" : "/plus"
                        : `/?category=${category.id}`}
                      aria-label={isLocked
                        ? `${category.title}: ${lockedLabel}`
                        : category.title}
                    >
                      <Box className="game-card-art" aria-hidden="true">
                        <span className="game-card-spark spark-one" />
                        <span className="game-card-spark spark-two" />
                        <span className="game-card-icon">
                          <GameIcon />
                        </span>
                        {categoryImageFiles[category.id] &&
                          process.env.REACT_APP_SUPABASE_URL && (
                            <img
                              className="game-category-image"
                              src={`${process.env.REACT_APP_SUPABASE_URL.replace(/\/$/, "")}/storage/v1/object/public/edufan-game-assets/categories/${categoryImageFiles[category.id]}`}
                              alt=""
                              loading="lazy"
                              onError={(event) => event.currentTarget.remove()}
                            />
                          )}
                        {isLocked && (
                          <span className="game-access-lock">
                            <Lock aria-hidden="true" />
                          </span>
                        )}
                      </Box>
                      <Box className="game-card-caption">
                        <Typography component="h3">{category.title}</Typography>
                        <Typography component="p">
                          {category.description}
                        </Typography>
                        {unlockDetails.map((detail, index) => (
                          <Typography
                            component="span"
                            className={`game-locked-label${isLocked ? "" : " game-unlock-requirement"}`}
                            key={`${category.id}-unlock-${index}`}
                          >
                            {detail}
                          </Typography>
                        ))}
                      </Box>
                    </CardActionArea>
                  </Card>
                );
              })}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

const categoryImageFiles = {
  "art-music": "musica_arte.svg",
  stories: "cuentos.svg",
  riddles: "adivinanzas.svg",
  "tongue-twisters": "trabalenguas.svg",
  memory: "memoria.svg",
  "shapes-colors": "formas_colores.svg",
  resources: "rompecabezas.svg",
  english: "idiomas.svg",
  science: "ciencia.svg",
  "world-history": "historia.svg",
  math: "matematicas.svg",
  words: "palabras.svg",
};

const gameCoverFiles = {
  "art-music-quiz": "art-music-quiz.png",
  english: "english.png",
  "interactive-stories": "interactive-stories.png",
  "first-words": "first-words.png",
  "math-addition": "math-addition.png",
  "math-multiplication-division": "math-multiplication-division.png",
  memory: "memory.png",
  "number-series": "number-series.png",
  "picture-puzzles": "picture-puzzles.png",
  puzzles: "puzzles.png",
  "jigsaw-puzzles": "puzzles-dinosaurs.png",
  riddles: "riddles.png",
  science: "science.png",
  "scrambled-words": "scrambled-words.png",
  "shadow-puzzles": "shadow-puzzles.png",
  "shapes-colors": "shapes-colors.png",
  songs: "songs.png",
  spanish: "spanish.png",
  stories: "stories.png",
  "tongue-twisters": "tongue-twisters.png",
  "word-counter": "word-counter.png",
  "world-history": "world-history.png",
};

function getGameCoverUrl(gameId) {
  const imageFile = gameCoverFiles[gameId] || `${gameId}.png`;
  const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
  if (!imageFile || !supabaseUrl) return "";

  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/edufan-game-assets/games/covers/${imageFile}`;
}

function GameCardContent({
  Icon,
  game,
  coverImageUrl,
  comingSoonLabel,
  locked,
  lockedLabel,
  unlockDetails,
}) {
  const [coverImageFailed, setCoverImageFailed] = React.useState(false);

  return (
    <>
      <Box className="game-card-art" aria-hidden="true">
        <span className="game-card-spark spark-one" />
        <span className="game-card-spark spark-two" />
        <span className="game-card-icon">
          <Icon />
        </span>
        {coverImageUrl && !coverImageFailed && (
          <img
            className="game-card-cover"
            src={coverImageUrl}
            alt=""
            loading="lazy"
            onError={() => {
              console.error(`Could not load game cover for ${game.id}:`, coverImageUrl);
              setCoverImageFailed(true);
            }}
          />
        )}
        {locked && (
          <span className="game-access-lock">
            <Lock aria-hidden="true" />
          </span>
        )}
      </Box>
      <Box className="game-card-caption">
        <Typography component="h3">{game.title}</Typography>
        {game.route && <Typography component="p">{game.description}</Typography>}
        {comingSoonLabel && (
          <Typography component="span" className="game-coming-soon-label">
            {comingSoonLabel}
          </Typography>
        )}
        {unlockDetails.map((detail) => (
          <Typography
            component="span"
            className="game-locked-label"
            key={detail}
          >
            {detail}
          </Typography>
        ))}
        {locked && !unlockDetails.length && (
          <Typography component="span" className="game-locked-label">
            {lockedLabel}
          </Typography>
        )}
      </Box>
    </>
  );
}

function getUnlockDetails(entry, t, achievementTitles, isSubscriber, pointsSyncError) {
  if (isSubscriber && pointsSyncError) return [t.pointsSyncError];
  const text = getUnlockRequirementText({
    points: entry.unlockPoints,
    achievement: entry.unlockAchievement,
    isSubscriber,
  }, t, achievementTitles);
  return text ? [text] : [];
}

function getGameUnlockDetails(
  game,
  category,
  t,
  achievementTitles,
  isSubscriber,
  pointsSyncError,
  { categoryIsLocked, gameIsLocked },
) {
  if (isSubscriber && pointsSyncError) return [t.pointsSyncError];

  const categoryRule = categoryIsLocked ? getUnlockRequirementText({
    points: category.unlockPoints,
    achievement: category.unlockAchievement,
    isSubscriber,
  }, t, achievementTitles) : "";
  const gameRule = gameIsLocked ? getUnlockRequirementText({
    points: game.unlockPoints,
    achievement: game.unlockAchievement,
    isSubscriber,
  }, t, achievementTitles) : "";
  if (categoryRule && gameRule
    && category.unlockPoints === game.unlockPoints
    && category.unlockAchievement === game.unlockAchievement) {
    return [t.categoryUnlockRule?.replace("{rule}", categoryRule) || categoryRule];
  }

  return [
    categoryRule && t.categoryUnlockRule?.replace("{rule}", categoryRule),
    gameRule && t.gameUnlockRule?.replace("{rule}", gameRule),
  ].filter(Boolean);
}
