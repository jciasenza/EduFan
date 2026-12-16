import React, { useEffect, useState } from "react";
import {
  Alert,
  Card,
  LinearProgress,
  Typography,
} from "@mui/material";
import { AutoAwesome, AutoStories } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import AppButton from "../../../components/ui/AppButton";
import GameFeedbackModal from "../../../components/games/GameFeedbackModal";
import GameToolbar from "../../../components/games/GameToolbar";
import Loading from "../../../components/ui/Loading";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import supabase from "../../../lib/supabaseClient";
import { notifyGameProgressSaved } from "../../gameLevelUtils";
import "./InteractiveStoriesGame.css";

const GAME_ID = "interactive-stories";
const VOLUME = 1;
const STORY_ASSETS_BY_LEVEL = {
  1: { slug: "bosque-encantado", cover: "02_bosque_encantado.png" },
  2: { slug: "misterio-castillo", cover: "01_misterio_del_castillo.png" },
  3: { slug: "tesoro-piratas", cover: "03_tesoro_de_los_piratas.png" },
  4: { slug: "dragon-perdido", cover: "04_el_dragon_perdido.png" },
  5: { slug: "isla-dinosaurios", cover: "05_isla_de_los_dinosaurios.png" },
};
const STORY_SCENE_FILES = [
  "01_llegada.png",
  "02_descubrimiento.png",
  "03_encuentro.png",
  "04_desafio.png",
  "05_final.png",
];

function getPublicStoryImageUrl(path) {
  if (!supabase) return "";
  return supabase.storage
    .from("edufan-game-assets")
    .getPublicUrl(path)
    .data.publicUrl;
}

function isValidAdventure(adventure) {
  if (
    !adventure
    || typeof adventure.title !== "string"
    || !adventure.title.trim()
    || typeof adventure.intro !== "string"
    || !adventure.intro.trim()
    || typeof adventure.startNode !== "string"
    || !Array.isArray(adventure.nodes)
    || adventure.nodes.length < 3
  ) {
    return false;
  }

  const nodesById = new Map();
  for (const node of adventure.nodes) {
    if (
      !node
      || typeof node.id !== "string"
      || !node.id.trim()
      || typeof node.text !== "string"
      || !node.text.trim()
      || nodesById.has(node.id)
    ) {
      return false;
    }
    nodesById.set(node.id, node);
  }

  const startNode = nodesById.get(adventure.startNode);
  if (!startNode || startNode.ending) return false;

  return adventure.nodes.every((node) => {
    if (node.ending) {
      return typeof node.endingTitle === "string"
        && node.endingTitle.trim()
        && (!node.choices || node.choices.length === 0);
    }
    return Array.isArray(node.choices)
      && node.choices.length >= 2
      && node.choices.every((choice) => (
        choice
        && typeof choice.text === "string"
        && choice.text.trim()
        && typeof choice.next === "string"
        && nodesById.has(choice.next)
      ));
  });
}

function getLocalCompletedLevel() {
  const storedProgress = localStorage.getItem(`game-progress:${GAME_ID}:${VOLUME}`);
  if (storedProgress === null) return 0;
  const completedLevel = Number(storedProgress);
  if (!Number.isSafeInteger(completedLevel) || completedLevel < 0) {
    throw new Error("Stored interactive stories progress is invalid.");
  }
  return completedLevel;
}

export default function InteractiveStoriesGame() {
  const { awardPoint, user, loading: authLoading } = useAuth();
  const { language, translations } = useLanguage();
  const text = translations.interactiveStoriesGame || {};
  const toolbarText = translations.gameToolbar || {};
  const navigate = useNavigate();
  const activeLanguage = language === "es" ? "es" : "en";
  const [levels, setLevels] = useState({});
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [showingIntroScene, setShowingIntroScene] = useState(false);
  const [currentNodeId, setCurrentNodeId] = useState("");
  const [decisionCount, setDecisionCount] = useState(0);
  const [adventureComplete, setAdventureComplete] = useState(false);
  const [completionModalOpen, setCompletionModalOpen] = useState(false);
  const [levelProgressSaved, setLevelProgressSaved] = useState(false);
  const [allLevelsComplete, setAllLevelsComplete] = useState(false);
  const [contentLoading, setContentLoading] = useState(true);
  const [contentError, setContentError] = useState("");
  const [progressError, setProgressError] = useState("");
  const [usingLocalContent, setUsingLocalContent] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [failedStoryImages, setFailedStoryImages] = useState({});

  useEffect(() => {
    let active = true;
    if (authLoading) return () => { active = false; };

    const loadAdventures = async () => {
      setContentLoading(true);
      setContentError("");
      setProgressError("");
      let progressLoading = false;

      try {
        let contentLevels = {};
        let completed = 0;
        let localContent = false;

        if (!supabase) {
          const response = await fetch(
            `${process.env.PUBLIC_URL}/data/interactive-stories.json`,
          );
          if (!response.ok) {
            throw new Error(`Could not load interactive stories (${response.status}).`);
          }
          const content = await response.json();
          const adventures = content[activeLanguage];
          if (!Array.isArray(adventures) || adventures.length === 0) {
            throw new Error(`No local interactive stories found (${activeLanguage}).`);
          }
          adventures.forEach((adventure, index) => {
            if (!isValidAdventure(adventure)) {
              throw new Error(`Local interactive story ${index + 1} has an invalid format.`);
            }
            contentLevels[index + 1] = adventure;
          });
          progressLoading = true;
          completed = getLocalCompletedLevel();
          progressLoading = false;
          localContent = true;
        } else {
          const { data, error } = await supabase
            .from("game_content")
            .select("content, level")
            .eq("game_id", GAME_ID)
            .eq("language", activeLanguage)
            .eq("volume", VOLUME)
            .eq("is_published", true)
            .order("level");
          if (error) throw error;
          if (!data?.length) {
            throw new Error(`No published interactive stories found (${activeLanguage}).`);
          }

          data.forEach((row) => {
            if (!Number.isSafeInteger(row.level) || row.level < 1) {
              throw new Error("An interactive story has an invalid level number.");
            }
            const adventure = Array.isArray(row.content) ? row.content[0] : null;
            if (!isValidAdventure(adventure)) {
              throw new Error(`Published interactive story level ${row.level} has an invalid format.`);
            }
            contentLevels[row.level] = adventure;
          });

          progressLoading = true;
          if (user) {
            const { data: savedProgress, error: progressQueryError } = await supabase
              .from("user_game_progress")
              .select("highest_completed_level")
              .eq("game_id", GAME_ID)
              .eq("volume", VOLUME)
              .maybeSingle();
            if (progressQueryError) throw progressQueryError;
            completed = savedProgress?.highest_completed_level || 0;
          } else {
            completed = getLocalCompletedLevel();
          }
          progressLoading = false;
        }

        const levelNumbers = Object.keys(contentLevels)
          .map(Number)
          .sort((left, right) => left - right);
        if (levelNumbers.some((levelNumber, index) => levelNumber !== index + 1)) {
          throw new Error("Published interactive story levels must be consecutive.");
        }
        const nextLevel = completed + 1;
        const levelToLoad = contentLevels[nextLevel]
          ? nextLevel
          : levelNumbers.length;
        const adventure = contentLevels[levelToLoad];
        if (!adventure) {
          throw new Error(`No interactive story available for level ${levelToLoad}.`);
        }

        if (!active) return;
        setLevels(contentLevels);
        setLevel(levelToLoad);
        setScore(completed);
        setStarted(false);
        setShowingIntroScene(false);
        setCurrentNodeId(adventure.startNode);
        setDecisionCount(0);
        setAdventureComplete(false);
        setCompletionModalOpen(false);
        setLevelProgressSaved(false);
        setAllLevelsComplete(completed >= levelNumbers.length);
        setUsingLocalContent(localContent);
      } catch (error) {
        if (!active) return;
        console.error("Could not load interactive stories or game progress:", error);
        setLevels({});
        setContentError(progressLoading
          ? text.progressLoadError
          : text.contentLoadError);
      } finally {
        if (active) setContentLoading(false);
      }
    };

    loadAdventures();
    return () => { active = false; };
  }, [
    activeLanguage,
    authLoading,
    retryCount,
    text.contentLoadError,
    text.progressLoadError,
    user,
  ]);

  const adventure = levels[level];
  const currentNode = adventure?.nodes.find((node) => node.id === currentNodeId);
  const totalLevels = Object.keys(levels).length;
  const progress = adventureComplete ? 100 : Math.min(90, decisionCount * 45);
  const storyAssets = STORY_ASSETS_BY_LEVEL[level];
  const sceneFileIndex = !started
    ? -1
    : showingIntroScene
      ? 0
      : currentNode?.ending
        ? STORY_SCENE_FILES.length - 1
        : Math.min(decisionCount + 1, STORY_SCENE_FILES.length - 2);
  const sceneImageUrl = storyAssets && sceneFileIndex >= 0
    ? getPublicStoryImageUrl(
      `stories/adventures/scenes/${storyAssets.slug}/${STORY_SCENE_FILES[sceneFileIndex]}`,
    )
    : "";
  const coverImageUrl = !started && storyAssets
    ? getPublicStoryImageUrl(`stories/adventures/covers/${storyAssets.cover}`)
    : "";
  const markStoryImageFailed = (url) => {
    console.error("Could not load interactive story image:", url);
    setFailedStoryImages((images) => ({ ...images, [url]: true }));
  };

  const beginAdventure = () => {
    if (!adventure) return;
    setStarted(true);
    setShowingIntroScene(true);
    setCurrentNodeId(adventure.startNode);
    setDecisionCount(0);
  };

  const continueAdventure = () => setShowingIntroScene(false);

  const choosePath = (choice) => {
    if (adventureComplete || savingProgress) return;
    const nextNode = adventure.nodes.find((node) => node.id === choice.next);
    if (!nextNode) {
      setContentError(text.contentLoadError);
      console.error(`Interactive story choice points to missing node "${choice.next}".`);
      return;
    }
    setCurrentNodeId(nextNode.id);
    setDecisionCount((count) => count + 1);
    if (nextNode.ending) {
      setAdventureComplete(true);
      setCompletionModalOpen(false);
      setLevelProgressSaved(false);
      setScore((currentScore) => currentScore + 1);
      awardPoint(GAME_ID);
    }
  };

  const finishAdventure = async () => {
    if (savingProgress || !adventureComplete) return;
    if (levelProgressSaved) {
      setCompletionModalOpen(true);
      return;
    }

    setSavingProgress(true);
    setProgressError("");

    try {
      if (supabase && user) {
        const { data, error } = await supabase.rpc("complete_game_level", {
          p_game_id: GAME_ID,
          p_volume: VOLUME,
          p_language: activeLanguage,
          p_level: level,
        });
        if (error) throw error;
        const completed = Number(data);
        if (!Number.isSafeInteger(completed) || completed < level) {
          throw new Error("The interactive stories progress response is invalid.");
        }
        notifyGameProgressSaved();
      } else {
        localStorage.setItem(`game-progress:${GAME_ID}:${VOLUME}`, String(level));
      }

      setLevelProgressSaved(true);
      setCompletionModalOpen(true);
    } catch (error) {
      console.error("Could not save completed interactive story level:", error);
      setProgressError(text.progressSaveError);
    } finally {
      setSavingProgress(false);
    }
  };

  const continueAfterCompletion = () => {
    setCompletionModalOpen(false);
    setProgressError("");

    const nextLevel = level + 1;
    if (levels[nextLevel]) {
      setLevel(nextLevel);
      setStarted(false);
      setShowingIntroScene(false);
      setCurrentNodeId(levels[nextLevel].startNode);
      setDecisionCount(0);
      setAdventureComplete(false);
      setLevelProgressSaved(false);
      setAllLevelsComplete(false);
      return;
    }

    setAdventureComplete(false);
    setAllLevelsComplete(true);
  };

  return (
    <main className="interactive-stories-game">
      <Card className="interactive-stories-card" component="section">
        <GameToolbar
          level={level}
          points={score}
          levelLabel={text.level}
          pointsLabel={toolbarText.points || text.score}
          exitLabel={text.exit}
          onExit={() => navigate("/?category=stories")}
        />
        <div className="interactive-stories-badge" aria-hidden="true">
          <AutoStories />
        </div>
        <Typography component="h1" variant="h3" className="interactive-stories-title">
          {text.title}
        </Typography>
        <Typography className="interactive-stories-description">
          {text.description}
        </Typography>

        {contentLoading ? (
          <div className="interactive-stories-loading" role="status">
            <Loading aria-label={text.contentLoading} />
            <Typography>{text.contentLoading}</Typography>
          </div>
        ) : contentError ? (
          <div className="interactive-stories-content-error">
            <Alert severity="error" role="alert">{contentError}</Alert>
            <AppButton onClick={() => setRetryCount((count) => count + 1)}>
              {text.retry}
            </AppButton>
          </div>
        ) : allLevelsComplete ? (
          <div className="interactive-stories-finish">
            <span className="interactive-stories-finish-emoji" aria-hidden="true">🎉</span>
            <Typography component="h2">{text.allLevelsComplete}</Typography>
            <Typography className="interactive-stories-final-score">
              {text.finalScore}: {score}
            </Typography>
            <AppButton
              onClick={() => navigate("/?category=stories")}
              endIcon={<AutoAwesome />}
            >
              {text.returnToStories}
            </AppButton>
          </div>
        ) : adventure ? (
          <>
            {usingLocalContent && (
              <Alert className="interactive-stories-notice" severity="info" role="status">
                {text.localContentNotice}
              </Alert>
            )}
            {progressError && (
              <Alert className="interactive-stories-notice" severity="error" role="alert">
                {progressError}
              </Alert>
            )}
            {(failedStoryImages[coverImageUrl] || failedStoryImages[sceneImageUrl]) && (
              <Alert className="interactive-stories-notice" severity="warning" role="alert">
                {text.storyImageLoadError}
              </Alert>
            )}
            {coverImageUrl && !failedStoryImages[coverImageUrl] && (
              <img
                className="interactive-story-cover"
                src={coverImageUrl}
                alt={adventure.title}
                onError={() => markStoryImageFailed(coverImageUrl)}
              />
            )}
            <div className="interactive-stories-status">
              <Typography>{text.level} {level} {text.of} {totalLevels}</Typography>
              <Typography>{text.score}: {score}</Typography>
            </div>
            <LinearProgress
              className="interactive-stories-progress"
              variant="determinate"
              value={progress}
              aria-label={text.progress}
            />
            <article className="interactive-story-scene" aria-live="polite">
              {sceneImageUrl && !failedStoryImages[sceneImageUrl] ? (
                <img
                  className="interactive-story-scene-image"
                  src={sceneImageUrl}
                  alt={currentNode?.text || adventure.intro}
                  onError={() => markStoryImageFailed(sceneImageUrl)}
                />
              ) : started ? (
                <span className="interactive-story-emoji" aria-hidden="true">
                  {currentNode?.emoji || adventure.emoji || "📖"}
                </span>
              ) : null}
              <Typography component="h2" className="interactive-story-heading">
                {adventure.title}
              </Typography>
              {currentNode?.ending && (
                <Typography
                  component="h3"
                  className="interactive-story-ending-title"
                >
                  {currentNode.endingTitle}
                </Typography>
              )}
              <Typography className="interactive-story-text">
                {!started
                  ? text.coverPrompt
                  : (showingIntroScene ? adventure.intro : currentNode?.text)}
              </Typography>
            </article>
            {!started ? (
              <AppButton onClick={beginAdventure} endIcon={<AutoAwesome />}>
                {text.begin}
              </AppButton>
            ) : showingIntroScene ? (
              <AppButton onClick={continueAdventure} endIcon={<AutoAwesome />}>
                {text.continueStory}
              </AppButton>
            ) : adventureComplete ? (
              <AppButton
                onClick={finishAdventure}
                disabled={savingProgress}
                endIcon={!savingProgress && <AutoAwesome />}
              >
                {savingProgress
                  ? text.savingProgress
                  : (progressError ? text.retry : text.finishStory)}
              </AppButton>
            ) : currentNode?.choices?.length > 0 ? (
              <>
                <Typography className="interactive-stories-prompt">
                  {text.decisionPrompt}
                </Typography>
                <div className="interactive-stories-choices">
                  {currentNode.choices.map((choice) => (
                    <button
                      className="interactive-stories-choice"
                      key={`${currentNode.id}-${choice.next}`}
                      type="button"
                      onClick={() => choosePath(choice)}
                    >
                      <span aria-hidden="true">✨</span>
                      {choice.text}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : null}
      </Card>
      <GameFeedbackModal
        open={completionModalOpen}
        severity="success"
        title={text.ending}
        message={levels[level + 1]
          ? text.nextAdventurePrompt
          : text.allAdventuresCompleteMessage}
        actionLabel={levels[level + 1] ? text.nextAdventure : text.finish}
        actionDisabled={savingProgress}
        onClose={() => setCompletionModalOpen(false)}
        onAction={continueAfterCompletion}
      />
    </main>
  );
}
