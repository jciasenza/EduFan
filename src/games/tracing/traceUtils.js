export const TRACE_GRID_SIZE = 7;

const spanishConsonantLevels = [
  ["B", "C", "D", "F", "G"],
  ["H", "J", "K", "L", "M"],
  ["N", "Ñ", "P", "Q"],
  ["R", "S", "T", "V"],
  ["W", "X", "Y", "Z"],
];

const englishConsonantLevels = [
  ["B", "C", "D", "F", "G"],
  ["H", "J", "K", "L"],
  ["M", "N", "P", "Q"],
  ["R", "S", "T", "V"],
  ["W", "X", "Y", "Z"],
];

const vowelLevels = [
  ["A", "E", "I", "O", "U"],
  ["A", "I", "E", "U", "O"],
  ["E", "A", "O", "I", "U"],
  ["I", "O", "U", "A", "E"],
  ["U", "E", "O", "A", "I"],
];

const spanishMixedLevels = [
  ["A", "B", "E", "C", "I"],
  ["O", "D", "U", "F", "A"],
  ["G", "E", "H", "I", "J"],
  ["K", "O", "L", "U", "M"],
  ["N", "A", "Ñ", "E", "P"],
];

const englishMixedLevels = [
  ["A", "B", "E", "C", "I"],
  ["O", "D", "U", "F", "A"],
  ["G", "E", "H", "I", "J"],
  ["K", "O", "L", "U", "M"],
  ["N", "A", "P", "E", "Q"],
];

export function createLocalTraceLevels(language, type) {
  const symbolsByLevel = type === "numbers"
    ? Array.from({ length: 5 }, () => (
      Array.from({ length: 10 }, (_, index) => String(index))
    ))
    : [
      ...vowelLevels,
      ...(language === "es" ? spanishConsonantLevels : englishConsonantLevels),
      ...(language === "es" ? spanishMixedLevels : englishMixedLevels),
    ];

  return Object.fromEntries(symbolsByLevel.map((symbols, index) => [
    index + 1,
    [{ gridSize: TRACE_GRID_SIZE, symbols }],
  ]));
}

export function isValidTraceLevel(content) {
  if (!Array.isArray(content) || content.length !== 1) return false;
  const [config] = content;
  if (
    !config
    || !Number.isSafeInteger(config.gridSize)
    || config.gridSize < 4
    || config.gridSize > 10
    || !Array.isArray(config.symbols)
    || config.symbols.length < 2
    || config.symbols.length > config.gridSize ** 2
  ) return false;

  return config.symbols.every((symbol) => (
    typeof symbol === "string"
    && symbol.trim() === symbol
    && symbol.length > 0
    && (
      Array.from(symbol).length === 1
      || /^\d+$/.test(symbol)
    )
  )) && new Set(config.symbols).size === config.symbols.length;
}

export function createTraceTargets(
  symbols,
  level,
  gameId,
  gridSize = TRACE_GRID_SIZE,
  layoutSeed = 0,
) {
  const seedText = `${gameId}:${level}:${symbols.join("")}:${layoutSeed}`;
  if (symbols.length === 0) return [];
  const route = createTraceRoute(gridSize, seedText);
  if (symbols.length > route.length) {
    throw new Error("The tracing board does not have enough cells for all symbols.");
  }

  const nextRandom = createSeededRandom(`${seedText}:target-offset`);
  const spacing = symbols.length > 1
    ? Math.max(1, Math.floor((route.length - 1) / (symbols.length - 1)))
    : 0;
  const maxStartIndex = route.length - 1 - spacing * (symbols.length - 1);
  const startIndex = Math.floor(nextRandom() * (maxStartIndex + 1));

  return symbols.map((symbol, index) => {
    const cell = route[startIndex + index * spacing];
    return {
      symbol,
      x: cell.x + 0.5,
      y: cell.y + 0.5,
    };
  });
}

export function createTraceRoute(gridSize, seedText) {
  const nextRandom = createSeededRandom(seedText);
  const isVertical = nextRandom() < 0.5;
  const isSpiral = nextRandom() < 0.5;
  const route = [];

  if (isSpiral) {
    let top = 0;
    let bottom = gridSize - 1;
    let left = 0;
    let right = gridSize - 1;
    while (top <= bottom && left <= right) {
      for (let x = left; x <= right; x += 1) route.push({ x, y: top });
      top += 1;
      for (let y = top; y <= bottom; y += 1) route.push({ x: right, y });
      right -= 1;
      if (top <= bottom) {
        for (let x = right; x >= left; x -= 1) route.push({ x, y: bottom });
        bottom -= 1;
      }
      if (left <= right) {
        for (let y = bottom; y >= top; y -= 1) route.push({ x: left, y });
        left += 1;
      }
    }
  } else if (isVertical) {
    for (let x = 0; x < gridSize; x += 1) {
      for (let offset = 0; offset < gridSize; offset += 1) {
        route.push({
          x,
          y: x % 2 === 0 ? offset : gridSize - 1 - offset,
        });
      }
    }
  } else {
    for (let y = 0; y < gridSize; y += 1) {
      for (let offset = 0; offset < gridSize; offset += 1) {
        route.push({
          x: y % 2 === 0 ? offset : gridSize - 1 - offset,
          y,
        });
      }
    }
  }

  const transpose = nextRandom() < 0.5;
  const flipHorizontal = nextRandom() < 0.5;
  const flipVertical = nextRandom() < 0.5;
  const transformed = route.map(({ x, y }) => {
    let nextX = transpose ? y : x;
    let nextY = transpose ? x : y;
    if (flipHorizontal) nextX = gridSize - 1 - nextX;
    if (flipVertical) nextY = gridSize - 1 - nextY;
    return { x: nextX, y: nextY };
  });
  if (nextRandom() < 0.5) transformed.reverse();
  return transformed;
}

function createSeededRandom(seedText) {
  let seed = 0;
  Array.from(seedText).forEach((character) => {
    seed = ((seed << 5) - seed + character.codePointAt(0)) | 0;
  });
  seed >>>= 0;

  const nextRandom = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return nextRandom;
}

export function getTraceCell(point, gridSize) {
  const toCell = (coordinate) => Math.max(
    0,
    Math.min(gridSize - 1, Math.floor(coordinate)),
  );
  return { x: toCell(point.x), y: toCell(point.y) };
}

export function clampTracePoint(point, gridSize) {
  const clamp = (coordinate) => Math.max(0, Math.min(gridSize, coordinate));
  return { x: clamp(point.x), y: clamp(point.y) };
}

export function getOrthogonalCellPath(start, destination, axis) {
  const destinationCoordinate = axis === "x" ? destination.x : destination.y;
  const startCoordinate = axis === "x" ? start.x : start.y;
  const direction = Math.sign(destinationCoordinate - startCoordinate);
  const cells = [];
  let current = { ...start };

  while (axis === "x" ? current.x !== destinationCoordinate : current.y !== destinationCoordinate) {
    current = {
      x: axis === "x" ? current.x + direction : current.x,
      y: axis === "y" ? current.y + direction : current.y,
    };
    cells.push(current);
  }
  return cells;
}

export function isNearTraceSegment(point, start, end, threshold = 0.4) {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const lengthSquared = deltaX ** 2 + deltaY ** 2;
  const projection = lengthSquared === 0
    ? 0
    : Math.max(0, Math.min(1, (
      (point.x - start.x) * deltaX + (point.y - start.y) * deltaY
    ) / lengthSquared));
  const closestX = start.x + projection * deltaX;
  const closestY = start.y + projection * deltaY;
  return Math.hypot(point.x - closestX, point.y - closestY) <= threshold;
}

export function doesTraceSelfIntersect(start, end, tracePoints, clearance = 0.2) {
  for (let index = 0; index < tracePoints.length - 1; index += 1) {
    const previousStart = tracePoints[index];
    const previousEnd = tracePoints[index + 1];
    const isAdjacentSegment = index === tracePoints.length - 2
      && previousEnd.x === start.x
      && previousEnd.y === start.y;

    if (isAdjacentSegment) {
      const previousX = previousStart.x - start.x;
      const previousY = previousStart.y - start.y;
      const nextX = end.x - start.x;
      const nextY = end.y - start.y;
      const crossProduct = previousX * nextY - previousY * nextX;
      const dotProduct = previousX * nextX + previousY * nextY;
      if (Math.abs(crossProduct) < 1e-9 && dotProduct > 1e-9) return true;
      continue;
    }

    if (segmentsIntersect(start, end, previousStart, previousEnd)) return true;
    const distance = Math.min(
      pointToSegmentDistance(start, previousStart, previousEnd),
      pointToSegmentDistance(end, previousStart, previousEnd),
      pointToSegmentDistance(previousStart, start, end),
      pointToSegmentDistance(previousEnd, start, end),
    );
    if (distance <= clearance) return true;
  }
  return false;
}

function pointToSegmentDistance(point, start, end) {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const lengthSquared = deltaX ** 2 + deltaY ** 2;
  const projection = lengthSquared === 0
    ? 0
    : Math.max(0, Math.min(1, (
      (point.x - start.x) * deltaX + (point.y - start.y) * deltaY
    ) / lengthSquared));
  return Math.hypot(
    point.x - (start.x + projection * deltaX),
    point.y - (start.y + projection * deltaY),
  );
}

function segmentsIntersect(firstStart, firstEnd, secondStart, secondEnd) {
  const orientation = (start, end, point) => (
    (end.x - start.x) * (point.y - start.y)
    - (end.y - start.y) * (point.x - start.x)
  );
  const onSegment = (start, end, point) => (
    point.x >= Math.min(start.x, end.x) - 1e-9
    && point.x <= Math.max(start.x, end.x) + 1e-9
    && point.y >= Math.min(start.y, end.y) - 1e-9
    && point.y <= Math.max(start.y, end.y) + 1e-9
  );
  const first = orientation(firstStart, firstEnd, secondStart);
  const second = orientation(firstStart, firstEnd, secondEnd);
  const third = orientation(secondStart, secondEnd, firstStart);
  const fourth = orientation(secondStart, secondEnd, firstEnd);

  if (
    ((first > 0 && second < 0) || (first < 0 && second > 0))
    && ((third > 0 && fourth < 0) || (third < 0 && fourth > 0))
  ) return true;

  return (Math.abs(first) < 1e-9 && onSegment(firstStart, firstEnd, secondStart))
    || (Math.abs(second) < 1e-9 && onSegment(firstStart, firstEnd, secondEnd))
    || (Math.abs(third) < 1e-9 && onSegment(secondStart, secondEnd, firstStart))
    || (Math.abs(fourth) < 1e-9 && onSegment(secondStart, secondEnd, firstEnd));
}
