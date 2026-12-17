import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Card,
  LinearProgress,
  Typography,
} from "@mui/material";
import { AutoAwesome, Gesture, Replay } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import AppButton from "../../components/ui/AppButton";
import GameFeedbackModal from "../../components/games/GameFeedbackModal";
import GameToolbar from "../../components/games/GameToolbar";
import Loading from "../../components/ui/Loading";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { loadGameLevels, saveGameLevel } from "../gameLevelUtils";
import {
  clampTracePoint,
  createLocalTraceLevels,
  createTraceTargets,
  doesTraceSelfIntersect,
  getOrthogonalCellPath,
  getTraceCell,
  isNearTraceSegment,
  isValidTraceLevel,
  TRACE_GRID_SIZE,
} from "./traceUtils";
import "./TracingGame.css";

const VIEWBOX_SIZE = 700;
const POINTER_HIT_RADIUS = 0.42;
const EMPTY_SYMBOLS = [];
const getCellCenter = (cell) => ({ x: cell.x + 0.5, y: cell.y + 0.5 });

export default function TracingGame({ gameId, type }) {
  const { awardPoint, user, loading: authLoading } = useAuth();
  const { language, translations } = useLanguage();
  const navigate = useNavigate();
  const activeLanguage = language === "es" ? "es" : "en";
  const t = translations.tracingGame || {};
  const text = t.shared || {};
  const gameText = t[type] || {};
  const [config, setConfig] = useState(() => createLocalTraceLevels("es", type)[1][0]);
  const [availableLevels, setAvailableLevels] = useState({});
  const [level, setLevel] = useState(1);
  const [completedLevel, setCompletedLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [connectedCount, setConnectedCount] = useState(0);
  const [tracePoints, setTracePoints] = useState([]);
  const [hintTarget, setHintTarget] = useState(null);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [collisionOpen, setCollisionOpen] = useState(false);
  const [allLevelsComplete, setAllLevelsComplete] = useState(false);
  const [contentLoading, setContentLoading] = useState(true);
  const [contentError, setContentError] = useState("");
  const [progressError, setProgressError] = useState("");
  const [levelNotice, setLevelNotice] = useState("");
  const [usingLocalContent, setUsingLocalContent] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [layoutSeed, setLayoutSeed] = useState(() => Math.floor(Math.random() * 2 ** 32));
  const boardRef = useRef(null);
  const drawingRef = useRef(false);
  const cursorRef = useRef(null);
  const pointerCellRef = useRef(null);
  const axisRef = useRef(null);
  const nextTargetRef = useRef(0);
  const connectedCountRef = useRef(0);
  const tracePointsRef = useRef([]);
  const historyRef = useRef([]);
  const symbols = config?.symbols || EMPTY_SYMBOLS;
  const gridSize = config?.gridSize || TRACE_GRID_SIZE;
  const targets = useMemo(
    () => createTraceTargets(symbols, level, gameId, gridSize, layoutSeed),
    [gameId, gridSize, layoutSeed, level, symbols],
  );
  const cellSize = VIEWBOX_SIZE / gridSize;
  const progress = symbols.length
    ? (connectedCount / symbols.length) * 100
    : 0;

  useEffect(() => {
    let active = true;
    if (authLoading) return () => { active = false; };

    const load = async () => {
      setContentError("");
      setProgressError("");
      setContentLoading(true);

      try {
        const result = await loadGameLevels({
          gameId,
          language: activeLanguage,
          user,
          localLevels: createLocalTraceLevels(activeLanguage, type),
          validateContent: isValidTraceLevel,
        });
        if (!active) return;

        const selectedConfig = result.levels[result.level][0];
        setConfig(selectedConfig);
        setAvailableLevels(result.levels);
        setLevel(result.level);
        setCompletedLevel(result.completedLevel);
        setScore(result.completedLevel);
        setAllLevelsComplete(result.allLevelsComplete);
        setUsingLocalContent(result.usingLocalContent);
        setLevelNotice("");
        drawingRef.current = false;
        cursorRef.current = null;
        pointerCellRef.current = null;
        axisRef.current = null;
        nextTargetRef.current = 0;
        connectedCountRef.current = 0;
        tracePointsRef.current = [];
        historyRef.current = [];
        setConnectedCount(0);
        setTracePoints([]);
        setHintTarget(null);
        setIsLevelComplete(false);
      } catch (error) {
        if (!active) return;
        console.error(`Could not load ${gameId} levels or progress:`, error);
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
    gameId,
    retryCount,
    text.contentLoadError,
    text.progressLoadError,
    type,
    user,
  ]);

  const resetTrace = () => {
    drawingRef.current = false;
    cursorRef.current = null;
    pointerCellRef.current = null;
    axisRef.current = null;
    nextTargetRef.current = 0;
    connectedCountRef.current = 0;
    tracePointsRef.current = [];
    historyRef.current = [];
    setConnectedCount(0);
    setTracePoints([]);
    setHintTarget(null);
    setIsLevelComplete(false);
  };

  const showCollision = () => {
    drawingRef.current = false;
    resetTrace();
    setCollisionOpen(true);
  };

  const getPointerPosition = (event) => {
    const bounds = boardRef.current?.getBoundingClientRect();
    if (!bounds?.width || !bounds.height) return null;

    const x = ((event.clientX - bounds.left) / bounds.width) * gridSize;
    const y = ((event.clientY - bounds.top) / bounds.height) * gridSize;
    return clampTracePoint({ x, y }, gridSize);
  };

  const handlePointerDown = (event) => {
    if (isLevelComplete || allLevelsComplete || savingProgress || !targets.length) return;
    const pointerPosition = getPointerPosition(event);
    if (!pointerPosition) return;

    const lastConnectedIndex = connectedCountRef.current - 1;
    const startIndex = lastConnectedIndex < 0 ? 0 : lastConnectedIndex;
    const startTarget = targets[startIndex];
    if (!isNearTraceSegment(pointerPosition, startTarget, startTarget, POINTER_HIT_RADIUS)) {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    if (lastConnectedIndex < 0) {
      const startCell = getTraceCell(startTarget, gridSize);
      const start = getCellCenter(startCell);
      const initialPoints = [start];
      nextTargetRef.current = 1;
      connectedCountRef.current = 1;
      tracePointsRef.current = initialPoints;
      historyRef.current = [{ points: initialPoints, connectedCount: 1 }];
      setConnectedCount(1);
      setTracePoints(initialPoints);
      setHintTarget(null);
      cursorRef.current = startCell;
      pointerCellRef.current = startCell;
      axisRef.current = null;
    } else {
      cursorRef.current = getTraceCell(startTarget, gridSize);
      pointerCellRef.current = cursorRef.current;
      axisRef.current = null;
    }
  };

  const handlePointerMove = (event) => {
    if (!drawingRef.current) return;
    const pointerPosition = getPointerPosition(event);
    if (!pointerPosition) {
      showCollision();
      return;
    }

    event.preventDefault();
    const pointerCell = getTraceCell(pointerPosition, gridSize);
    const startCell = cursorRef.current;
    const previousPointerCell = pointerCellRef.current || startCell;
    if (!startCell || !previousPointerCell) return;
    if (pointerCell.x === startCell.x && pointerCell.y === startCell.y) return;

    let activeAxis = axisRef.current;
    if (!activeAxis) {
      activeAxis = Math.abs(pointerCell.x - startCell.x)
        >= Math.abs(pointerCell.y - startCell.y)
        ? "x"
        : "y";
    } else if (
      (
        activeAxis === "x"
        && (
          (
            pointerCell.y !== previousPointerCell.y
            && Math.abs(pointerCell.y - previousPointerCell.y)
              >= Math.abs(pointerCell.x - previousPointerCell.x)
          )
          || (startCell.x === pointerCell.x && startCell.y !== pointerCell.y)
        )
      )
      || (
        activeAxis === "y"
        && (
          (
            pointerCell.x !== previousPointerCell.x
            && Math.abs(pointerCell.x - previousPointerCell.x)
              >= Math.abs(pointerCell.y - previousPointerCell.y)
          )
          || (startCell.y === pointerCell.y && startCell.x !== pointerCell.x)
        )
      )
    ) {
      activeAxis = activeAxis === "x" ? "y" : "x";
    }
    axisRef.current = activeAxis;
    pointerCellRef.current = pointerCell;

    const cells = getOrthogonalCellPath(startCell, pointerCell, activeAxis);
    if (!cells.length) return;

    const nextPoints = [...tracePointsRef.current];
    let stepStart = startCell;
    let nextTargetIndex = nextTargetRef.current;
    let nextConnectedCount = connectedCountRef.current;
    let reachedTarget = false;

    for (const cell of cells) {
      const targetIndex = targets.findIndex((target) => {
        const targetCell = getTraceCell(target, gridSize);
        return targetCell.x === cell.x && targetCell.y === cell.y;
      });
      if (
        targetIndex >= 0
        && targetIndex !== nextTargetIndex
        && targetIndex !== nextConnectedCount - 1
      ) {
        showCollision();
        return;
      }

      const segmentStart = getCellCenter(stepStart);
      const segmentEnd = getCellCenter(cell);
      if (doesTraceSelfIntersect(segmentStart, segmentEnd, nextPoints)) {
        showCollision();
        return;
      }

      nextPoints.push(segmentEnd);
      stepStart = cell;
      if (targetIndex === nextTargetIndex) {
        nextTargetIndex += 1;
        nextConnectedCount += 1;
        reachedTarget = true;
        historyRef.current.push({
          points: nextPoints,
          connectedCount: nextConnectedCount,
        });
        axisRef.current = null;
        break;
      }
    }

    tracePointsRef.current = nextPoints;
    setTracePoints(nextPoints);
    cursorRef.current = stepStart;
    if (reachedTarget) {
      nextTargetRef.current = nextTargetIndex;
      connectedCountRef.current = nextConnectedCount;
      setConnectedCount(nextConnectedCount);
      setHintTarget(null);
      if (nextConnectedCount === targets.length) {
        drawingRef.current = false;
        setIsLevelComplete(true);
      }
    }
  };

  const stopDrawing = (event) => {
    drawingRef.current = false;
    const lastConfirmedStep = historyRef.current[historyRef.current.length - 1];
    if (lastConfirmedStep) {
      tracePointsRef.current = lastConfirmedStep.points;
      setTracePoints(lastConfirmedStep.points);
      cursorRef.current = targets[lastConfirmedStep.connectedCount - 1]
        ? getTraceCell(targets[lastConfirmedStep.connectedCount - 1], gridSize)
        : null;
      pointerCellRef.current = cursorRef.current;
      axisRef.current = null;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const undoTrace = () => {
    drawingRef.current = false;
    if (historyRef.current.length <= 1) {
      resetTrace();
      return;
    }

    historyRef.current.pop();
    const previousStep = historyRef.current[historyRef.current.length - 1];
    tracePointsRef.current = previousStep.points;
    cursorRef.current = targets[previousStep.connectedCount - 1]
      ? getTraceCell(targets[previousStep.connectedCount - 1], gridSize)
      : null;
    pointerCellRef.current = cursorRef.current;
    axisRef.current = null;
    connectedCountRef.current = previousStep.connectedCount;
    nextTargetRef.current = previousStep.connectedCount;
    setTracePoints(previousStep.points);
    setConnectedCount(previousStep.connectedCount);
    setIsLevelComplete(false);
  };

  const completeLevel = async () => {
    if (!isLevelComplete || savingProgress) return;
    setSavingProgress(true);
    setProgressError("");
    try {
      const completed = await saveGameLevel({
        gameId,
        language: activeLanguage,
        user,
        level,
      });
      if (completed > completedLevel) {
        setScore((currentScore) => currentScore + 1);
        awardPoint(gameId);
      }
      setCompletedLevel(completed);
      const nextLevel = completed + 1;
      if (availableLevels[nextLevel]) {
        setConfig(availableLevels[nextLevel][0]);
        setLevel(nextLevel);
        setAllLevelsComplete(false);
        setLevelNotice(`${text.levelComplete} ${text.level} ${nextLevel}`);
        resetTrace();
      } else {
        setAllLevelsComplete(true);
        setIsLevelComplete(false);
      }
    } catch (error) {
      console.error(`Could not save completed ${gameId} level:`, error);
      setProgressError(text.progressSaveError);
    } finally {
      setSavingProgress(false);
    }
  };

  const replayLastLevel = () => {
    const replayLevel = Math.max(1, completedLevel);
    if (availableLevels[replayLevel]) {
      setConfig(availableLevels[replayLevel][0]);
      setLevel(replayLevel);
    }
    setAllLevelsComplete(false);
    setLevelNotice("");
    setProgressError("");
    setLayoutSeed(Math.floor(Math.random() * 2 ** 32));
    resetTrace();
  };

  const reshuffleBoard = () => {
    if (isLevelComplete || savingProgress) return;
    setLayoutSeed((seed) => (seed + 1) >>> 0);
    setLevelNotice("");
    resetTrace();
  };

  const svgPoints = tracePoints
    .map(({ x, y }) => `${x * cellSize},${y * cellSize}`)
    .join(" ");

  return (
    <main className={`tracing-game${type === "numbers" ? " tracing-game--numbers" : ""}`}>
      <Card className="tracing-game-card" component="section">
        <GameToolbar
          level={level}
          points={score}
          levelLabel={text.level}
          pointsLabel={text.points}
          exitLabel={text.exit}
          onExit={() => navigate(`/?category=${type === "numbers" ? "math" : "words"}`)}
        />
        <div className="tracing-game-badge" aria-hidden="true"><Gesture /></div>
        <Typography component="h1" variant="h3" className="tracing-game-title">
          {gameText.title}
        </Typography>
        <Typography className="tracing-game-description">
          {gameText.description}
        </Typography>

        {contentLoading ? (
          <div className="tracing-game-message" role="status">
            <Loading message={text.contentLoading} />
          </div>
        ) : contentError ? (
          <div className="tracing-game-message">
            <Alert severity="error" role="alert">{contentError}</Alert>
            <AppButton onClick={() => setRetryCount((count) => count + 1)}>
              {text.retry}
            </AppButton>
          </div>
        ) : allLevelsComplete ? (
          <div className="tracing-game-finish">
            <span aria-hidden="true">🎉</span>
            <Typography component="h2">{text.allLevelsComplete}</Typography>
            <Typography>
              {text.finalScore}: <span className="game-number">{score}</span>
            </Typography>
            <AppButton onClick={replayLastLevel} endIcon={<AutoAwesome />}>
              {text.playAgain}
            </AppButton>
          </div>
        ) : (
          <>
            {usingLocalContent && (
              <Alert className="tracing-game-notice" severity="info" role="status">
                {text.localContentNotice}
              </Alert>
            )}
            {levelNotice && (
              <Alert className="tracing-game-notice" severity="success" role="status">
                {levelNotice}
              </Alert>
            )}
            {progressError && (
              <Alert className="tracing-game-notice" severity="error" role="alert">
                {progressError}
              </Alert>
            )}

            <div className="tracing-game-status">
              <Typography>
                {text.level} <span className="game-number">{level}</span> /{" "}
                <span className="game-number">{Object.keys(availableLevels).length}</span>
              </Typography>
              <Typography>
                {text.connected} <span className="game-number">{connectedCount}</span> /{" "}
                <span className="game-number">{symbols.length}</span>
              </Typography>
            </div>
            <LinearProgress
              className="tracing-game-progress"
              variant="determinate"
              value={progress}
              aria-label={text.progress}
            />
            <Typography className="tracing-game-instruction" aria-live="polite">
              {gameText.instruction}
              {" "}
              <strong>{symbols.join(" → ")}</strong>
            </Typography>

            <div className="tracing-game-board-wrap">
              <svg
                ref={boardRef}
                className="tracing-game-board"
                viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
                role="img"
                aria-label={`${gameText.instruction} ${symbols.join(", ")}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDrawing}
                onPointerCancel={stopDrawing}
              >
                <rect
                  className="tracing-game-board-background"
                  x="1"
                  y="1"
                  width={VIEWBOX_SIZE - 2}
                  height={VIEWBOX_SIZE - 2}
                  rx="48"
                />
                {Array.from({ length: gridSize + 1 }, (_, index) => {
                  const position = index * cellSize;
                  return (
                    <React.Fragment key={index}>
                      <line
                        className="tracing-game-grid-line"
                        x1={position}
                        y1="0"
                        x2={position}
                        y2={VIEWBOX_SIZE}
                      />
                      <line
                        className="tracing-game-grid-line"
                        x1="0"
                        y1={position}
                        x2={VIEWBOX_SIZE}
                        y2={position}
                      />
                    </React.Fragment>
                  );
                })}
                {tracePoints.length > 1 && (
                  <polyline
                    className="tracing-game-trail"
                    points={svgPoints}
                    aria-hidden="true"
                  />
                )}
                {targets.map((target, index) => {
                  const connected = index < connectedCount;
                  const isNext = index === connectedCount;
                  const isHint = index === hintTarget;
                  return (
                    <g
                      className={[
                        "tracing-game-target",
                        connected && "is-connected",
                        isNext && "is-next",
                        isHint && "is-hint",
                        target.symbol.length > 1 && "is-long",
                      ].filter(Boolean).join(" ")}
                      key={`${target.symbol}-${index}`}
                      transform={`translate(${target.x * cellSize} ${target.y * cellSize})`}
                    >
                      {isHint && <circle className="tracing-game-hint-ring" r="44" />}
                      <circle className="tracing-game-target-disc" r="34" />
                      <text
                        className="tracing-game-target-label"
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        {target.symbol}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="tracing-game-controls">
              <AppButton
                variant="secondary"
                disabled={connectedCount === 0 || isLevelComplete || savingProgress}
                onClick={undoTrace}
              >
                {text.undo}
              </AppButton>
              <AppButton
                variant="secondary"
                disabled={isLevelComplete || savingProgress || connectedCount === symbols.length}
                onClick={() => setHintTarget(connectedCount)}
              >
                {text.hint}
              </AppButton>
              <AppButton
                variant="secondary"
                startIcon={<Replay />}
                disabled={isLevelComplete || savingProgress}
                onClick={reshuffleBoard}
              >
                {text.resetBoard}
              </AppButton>
            </div>
            <span className="tracing-game-screen-reader" aria-live="polite">
              {text.connected} {connectedCount} {text.of} {symbols.length}
            </span>
          </>
        )}
      </Card>
      <GameFeedbackModal
        open={isLevelComplete}
        severity="success"
        title={text.levelFinished}
        message={progressError}
        messageSeverity="error"
        actionLabel={savingProgress
          ? text.savingProgress
          : level === Math.max(...Object.keys(availableLevels).map(Number))
            ? text.finishGame
            : text.nextLevel}
        actionDisabled={savingProgress}
        onAction={completeLevel}
      />
      <GameFeedbackModal
        open={collisionOpen}
        severity="warning"
        title={text.collisionTitle}
        message={text.collisionMessage}
        actionLabel={text.retry}
        onClose={() => setCollisionOpen(false)}
        onAction={() => setCollisionOpen(false)}
      />
    </main>
  );
}
