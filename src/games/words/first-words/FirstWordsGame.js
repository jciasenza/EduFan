import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Card,
  LinearProgress,
  Typography,
} from "@mui/material";
import { Abc, AutoAwesome } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import AppButton from "../../../components/ui/AppButton";
import GameFeedbackModal from "../../../components/games/GameFeedbackModal";
import GameToolbar from "../../../components/games/GameToolbar";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { loadGameLevels, saveGameLevel } from "../../gameLevelUtils";
import Loading from "../../../components/ui/Loading";
import "./FirstWordsGame.css";

const GAME_ID = "first-words";
const GAME_MODES = ["vowels", "consonants", "first-letter", "syllables", "letters"];
const LEVEL_MODES = ["vowels", "consonants", "first-letter", "syllables", "letters"];

const LETTERS = {
  vowels: { es: "aeiou", en: "aeiou" },
  consonants: { es: "bcdfghjklmnñpqrstvwxyz", en: "bcdfghjklmnpqrstvwxyz" },
  alphabet: { es: "abcdefghijklmnñopqrstuvwxyz", en: "abcdefghijklmnopqrstuvwxyz" },
};

const LOCAL_WORD_BANKS = {
  es: [
    { word: "gato", emoji: "🐱", syllables: ["ga", "to"] },
    { word: "casa", emoji: "🏠", syllables: ["ca", "sa"] },
    { word: "luna", emoji: "🌙", syllables: ["lu", "na"] },
    { word: "mesa", emoji: "🍽️", syllables: ["me", "sa"] },
    { word: "pato", emoji: "🦆", syllables: ["pa", "to"] },
    { word: "sapo", emoji: "🐸", syllables: ["sa", "po"] },
    { word: "nube", emoji: "☁️", syllables: ["nu", "be"] },
    { word: "foca", emoji: "🦭", syllables: ["fo", "ca"] },
    { word: "pera", emoji: "🍐", syllables: ["pe", "ra"] },
    { word: "taza", emoji: "☕", syllables: ["ta", "za"] },
  ],
  en: [
    { word: "rabbit", emoji: "🐰", syllables: ["rab", "bit"] },
    { word: "tiger", emoji: "🐯", syllables: ["ti", "ger"] },
    { word: "panda", emoji: "🐼", syllables: ["pan", "da"] },
    { word: "lemon", emoji: "🍋", syllables: ["lem", "on"] },
    { word: "robot", emoji: "🤖", syllables: ["ro", "bot"] },
    { word: "rocket", emoji: "🚀", syllables: ["rock", "et"] },
    { word: "basket", emoji: "🧺", syllables: ["bas", "ket"] },
    { word: "carrot", emoji: "🥕", syllables: ["car", "rot"] },
    { word: "kitten", emoji: "🐱", syllables: ["kit", "ten"] },
    { word: "sunset", emoji: "🌅", syllables: ["sun", "set"] },
  ],
};

function createLocalLevels(language) {
  return Object.fromEntries(LEVEL_MODES.map((mode, index) => [
    index + 1,
    [{ mode, rounds: 5, words: LOCAL_WORD_BANKS[language] }],
  ]));
}

const LOCAL_LEVELS = {
  es: createLocalLevels("es"),
  en: createLocalLevels("en"),
};

function isValidLevelConfig(content) {
  if (!Array.isArray(content) || content.length !== 1) return false;
  const [config] = content;
  if (
    !config
    || !GAME_MODES.includes(config.mode)
    || !Number.isSafeInteger(config.rounds)
    || config.rounds < 1
    || !Array.isArray(config.words)
    || config.words.length < config.rounds
  ) return false;

  const validWords = config.words.every((entry) => (
    entry
    && typeof entry.word === "string"
    && entry.word.trim().length > 0
    && (!entry.emoji || typeof entry.emoji === "string")
    && (config.mode !== "syllables"
      || (
        Array.isArray(entry.syllables)
        && entry.syllables.length > 1
        && entry.syllables.every((syllable) => typeof syllable === "string" && syllable.length > 0)
        && entry.syllables.join("").toLocaleLowerCase() === entry.word.toLocaleLowerCase()
      ))
    && (config.mode !== "vowels"
      || Array.from(entry.word.toLocaleLowerCase()).some((letter) => LETTERS.vowels.es.includes(letter)))
    && (config.mode !== "consonants"
      || Array.from(entry.word.toLocaleLowerCase()).some((letter) => (
        LETTERS.consonants.es.includes(letter) || LETTERS.consonants.en.includes(letter)
      )))
    && (config.mode !== "first-letter" || Array.from(entry.word).length > 1)
  ));
  if (!validWords) return false;

  const uniqueWords = new Set(config.words.map(({ word }) => word.trim().toLocaleLowerCase()));
  return uniqueWords.size === config.words.length;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createChoices(answer, pool) {
  const distractors = shuffle(Array.from(new Set(pool)).filter((letter) => letter !== answer));
  return shuffle([answer, ...distractors.slice(0, 3)]);
}

function createQuestions(config, language) {
  const selectedWords = shuffle(config.words).slice(0, config.rounds);
  return selectedWords.map((entry) => {
    const word = entry.word.toLocaleLowerCase(language);
    const letters = Array.from(word);

    if (config.mode === "syllables" || config.mode === "letters") {
      const tiles = config.mode === "syllables" ? entry.syllables : letters;
      return {
        kind: "build",
        emoji: entry.emoji || "",
        answer: word,
        tiles: shuffle(tiles),
      };
    }

    let missingIndex = 0;
    if (config.mode === "vowels" || config.mode === "consonants") {
      const targetLetters = Array.from(LETTERS[config.mode][language]);
      const positions = letters
        .map((letter, index) => (
          targetLetters.includes(letter.toLocaleLowerCase(language)) ? index : -1
        ))
        .filter((index) => index >= 0);
      missingIndex = positions[Math.floor(Math.random() * positions.length)];
    }

    const answerIndex = config.mode === "first-letter" ? 0 : missingIndex;
    const answer = letters[answerIndex].toLocaleLowerCase(language);
    const displayWord = letters
      .map((letter, index) => (index === answerIndex ? "_" : letter))
      .join("");
    const pool = config.mode === "vowels"
      ? LETTERS.vowels[language]
      : config.mode === "consonants"
        ? LETTERS.consonants[language]
        : LETTERS.alphabet[language];

    return {
      kind: "choice",
      emoji: entry.emoji || "",
      displayWord,
      answer,
      options: createChoices(answer, pool),
    };
  });
}

export default function FirstWordsGame() {
  const { awardPoint, user, loading: authLoading } = useAuth();
  const { language, translations } = useLanguage();
  const navigate = useNavigate();
  const t = translations.firstWordsGame || {};
  const text = t.shared || {};
  const activeLanguage = language === "es" ? "es" : "en";
  const [config, setConfig] = useState(LOCAL_LEVELS.es[1][0]);
  const [questions, setQuestions] = useState([]);
  const [availableLevels, setAvailableLevels] = useState({});
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [selectedTileIds, setSelectedTileIds] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [contentLoading, setContentLoading] = useState(true);
  const [contentError, setContentError] = useState("");
  const [usingLocalContent, setUsingLocalContent] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [allLevelsComplete, setAllLevelsComplete] = useState(false);
  const [levelNotice, setLevelNotice] = useState("");
  const [progressError, setProgressError] = useState("");
  const [savingProgress, setSavingProgress] = useState(false);

  useEffect(() => {
    let active = true;
    if (authLoading) return () => { active = false; };

    const load = async () => {
      setContentError("");
      setContentLoading(true);
      setProgressError("");

      try {
        const result = await loadGameLevels({
          gameId: GAME_ID,
          language: activeLanguage,
          user,
          localLevels: LOCAL_LEVELS[activeLanguage],
          validateContent: isValidLevelConfig,
        });
        if (!active) return;

        const selectedConfig = result.levels[result.level][0];
        const levelQuestions = createQuestions(selectedConfig, activeLanguage);
        setConfig(selectedConfig);
        setQuestions(levelQuestions);
        setAvailableLevels(result.levels);
        setLevel(result.level);
        setRound(result.allLevelsComplete ? levelQuestions.length : 0);
        setScore(0);
        setSelectedAnswer("");
        setSelectedTileIds([]);
        setFeedback("");
        setUsingLocalContent(result.usingLocalContent);
        setAllLevelsComplete(result.allLevelsComplete);
      } catch (error) {
        if (!active) return;
        console.error("Could not load first words level or progress:", error);
        setContentError(error.stage === "progress"
          ? text.progressLoadError
          : text.contentLoadError);
      } finally {
        if (active) setContentLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [
    activeLanguage,
    authLoading,
    retryCount,
    text.contentLoadError,
    text.progressLoadError,
    user,
  ]);

  const finished = questions.length > 0 && round >= questions.length;
  const currentQuestion = finished ? null : questions[round];
  const progress = questions.length ? (round / questions.length) * 100 : 0;
  const buildTiles = useMemo(
    () => (currentQuestion?.kind === "build"
      ? currentQuestion.tiles.map((value, index) => ({ id: `${round}-${index}`, value }))
      : []),
    [currentQuestion, round],
  );
  const selectedTiles = selectedTileIds
    .map((tileId) => buildTiles.find(({ id }) => id === tileId))
    .filter(Boolean);
  const builtWord = selectedTiles.map(({ value }) => value).join("");

  const checkAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore((currentScore) => currentScore + 1);
      awardPoint(GAME_ID);
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
    }
  };

  const handleChoice = (answer) => {
    if (feedback === "correct" || savingProgress || !currentQuestion) return;
    setSelectedAnswer(answer);
    checkAnswer(answer === currentQuestion.answer);
  };

  const handleTileSelect = (tileId) => {
    if (feedback === "correct" || savingProgress) return;
    setSelectedTileIds((currentIds) => (
      currentIds.includes(tileId) ? currentIds : [...currentIds, tileId]
    ));
  };

  const handleTileRemove = (tileId) => {
    if (feedback === "correct" || savingProgress) return;
    setSelectedTileIds((currentIds) => currentIds.filter((id) => id !== tileId));
  };

  const handleBuildCheck = () => {
    if (
      !currentQuestion
      || currentQuestion.kind !== "build"
      || selectedTiles.length !== buildTiles.length
      || feedback === "correct"
      || savingProgress
    ) return;
    checkAnswer(builtWord.toLocaleLowerCase(activeLanguage) === currentQuestion.answer);
  };

  const completeLevel = async () => {
    setSavingProgress(true);
    setProgressError("");
    try {
      const completed = await saveGameLevel({
        gameId: GAME_ID,
        language: activeLanguage,
        user,
        level,
      });
      const nextLevel = completed + 1;
      if (availableLevels[nextLevel]) {
        const nextConfig = availableLevels[nextLevel][0];
        const nextQuestions = createQuestions(nextConfig, activeLanguage);
        setConfig(nextConfig);
        setQuestions(nextQuestions);
        setLevel(nextLevel);
        setRound(0);
        setScore(0);
        setSelectedAnswer("");
        setSelectedTileIds([]);
        setFeedback("");
        setAllLevelsComplete(false);
        setLevelNotice(`${text.levelComplete} ${text.level} ${nextLevel}`);
      } else {
        setRound(questions.length);
        setFeedback("");
        setLevelNotice("");
        setAllLevelsComplete(true);
      }
    } catch (error) {
      console.error("Could not save completed first words level:", error);
      setProgressError(text.progressSaveError);
      setRound(questions.length);
    } finally {
      setSavingProgress(false);
    }
  };

  const handleNext = () => {
    if (round === questions.length - 1) {
      completeLevel();
      return;
    }
    setRound((currentRound) => currentRound + 1);
    setSelectedAnswer("");
    setSelectedTileIds([]);
    setFeedback("");
  };

  const handleFeedbackAction = () => {
    if (feedback === "correct") {
      handleNext();
      return;
    }
    setFeedback("");
    setSelectedAnswer("");
    setSelectedTileIds([]);
  };

  const restart = () => {
    setQuestions(createQuestions(config, activeLanguage));
    setRound(0);
    setScore(0);
    setSelectedAnswer("");
    setSelectedTileIds([]);
    setFeedback("");
    setAllLevelsComplete(false);
    setLevelNotice("");
    setProgressError("");
  };

  return (
    <main className="first-words-game">
      <Card className="first-words-card" component="section">
        <GameToolbar
          level={level}
          points={score}
          levelLabel={text.level}
          pointsLabel={text.points}
          exitLabel={text.exit}
          onExit={() => navigate("/?category=words")}
        />
        <div className="first-words-badge" aria-hidden="true"><Abc /></div>
        <Typography component="h1" variant="h3" className="first-words-title">
          {t.title}
        </Typography>
        <Typography className="first-words-description">{t.description}</Typography>

        {contentLoading ? (
          <div className="first-words-loading" role="status">
            <Loading aria-label={text.contentLoading} />
            <Typography>{text.contentLoading}</Typography>
          </div>
        ) : contentError ? (
          <div className="first-words-content-error">
            <Alert severity="error" role="alert">{contentError}</Alert>
            <AppButton onClick={() => setRetryCount((count) => count + 1)}>
              {text.retry}
            </AppButton>
          </div>
        ) : (
          <>
            {usingLocalContent && (
              <Alert className="first-words-notice" severity="info" role="status">
                {text.localContentNotice}
              </Alert>
            )}
            {levelNotice && (
              <Alert className="first-words-notice" severity="success" role="status">
                {levelNotice}
              </Alert>
            )}
            {progressError && (
              <Alert className="first-words-notice" severity="error" role="alert">
                {progressError}
              </Alert>
            )}

            {!finished && currentQuestion ? (
              <>
                <div className="first-words-status">
                  <Typography>{text.round} {round + 1} {text.of} {questions.length}</Typography>
                  <Typography>{text.levelNames?.[config.mode]}</Typography>
                </div>
                <LinearProgress
                  className="first-words-progress"
                  variant="determinate"
                  value={progress}
                  aria-label={text.progress}
                />
                <div className="first-words-prompt">
                  <span className="first-words-emoji" aria-hidden="true">
                    {currentQuestion.emoji}
                  </span>
                  <Typography className="first-words-question" aria-live="polite">
                    {text.prompts?.[config.mode]}
                  </Typography>
                  {currentQuestion.kind === "choice" && (
                    <Typography className="first-words-word">
                      {currentQuestion.displayWord}
                    </Typography>
                  )}
                </div>

                {currentQuestion.kind === "choice" ? (
                  <div className="first-words-choices">
                    {currentQuestion.options.map((option) => (
                      <button
                        className={`first-words-choice ${selectedAnswer === option && feedback === "correct" ? "is-correct" : ""} ${selectedAnswer === option && feedback === "incorrect" ? "is-incorrect" : ""}`}
                        key={option}
                        type="button"
                        aria-pressed={selectedAnswer === option}
                        disabled={feedback === "correct" || savingProgress}
                        onClick={() => handleChoice(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="first-words-builder">
                    <Typography className="first-words-instruction">
                      {text.buildInstruction}
                    </Typography>
                    <div className="first-words-answer" aria-label={text.answerArea}>
                      {selectedTiles.map(({ id, value }) => (
                        <button
                          className="first-words-tile is-selected"
                          key={id}
                          type="button"
                          aria-label={`${text.removeTile} ${value}`}
                          onClick={() => handleTileRemove(id)}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                    <div className="first-words-tiles">
                      {buildTiles.map(({ id, value }) => (
                        <button
                          className="first-words-tile"
                          key={id}
                          type="button"
                          disabled={selectedTileIds.includes(id)}
                          onClick={() => handleTileSelect(id)}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                    <AppButton
                      disabled={selectedTiles.length !== buildTiles.length || savingProgress}
                      onClick={handleBuildCheck}
                      endIcon={<AutoAwesome />}
                    >
                      {text.check}
                    </AppButton>
                  </div>
                )}
              </>
            ) : (
              <div className="first-words-finish">
                <span aria-hidden="true">🎉</span>
                <Typography component="h2">
                  {allLevelsComplete ? text.allLevelsComplete : text.finished}
                </Typography>
                <Typography className="first-words-final-score">
                  {text.finalScore}: {score} / {questions.length}
                </Typography>
                {allLevelsComplete ? (
                  <AppButton onClick={restart} endIcon={<AutoAwesome />}>
                    {text.playAgain}
                  </AppButton>
                ) : (
                  <AppButton
                    disabled={savingProgress}
                    onClick={completeLevel}
                    endIcon={!savingProgress && <AutoAwesome />}
                  >
                    {savingProgress ? text.savingProgress : text.finishLevel}
                  </AppButton>
                )}
              </div>
            )}
          </>
        )}
      </Card>
      <GameFeedbackModal
        open={!finished && (feedback === "correct" || feedback === "incorrect")}
        severity={feedback === "correct" ? "success" : "warning"}
        title={feedback === "correct" ? text.correct : text.tryAgain}
        actionLabel={feedback === "correct"
          ? (round === questions.length - 1 ? text.finishLevel : text.next)
          : text.retry}
        actionDisabled={savingProgress}
        onClose={handleFeedbackAction}
        onAction={handleFeedbackAction}
      />
    </main>
  );
}
