import {
  createLocalTraceLevels,
  createTraceRoute,
  createTraceTargets,
  clampTracePoint,
  doesTraceSelfIntersect,
  getOrthogonalCellPath,
  getTraceCell,
  isNearTraceSegment,
  isValidTraceLevel,
} from "./traceUtils";

describe("createLocalTraceLevels", () => {
  it("creates five number levels from zero through nine", () => {
    const levels = createLocalTraceLevels("es", "numbers");

    expect(Object.keys(levels)).toHaveLength(5);
    expect(levels[1][0].symbols).toEqual(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);
    expect(levels[5][0].symbols).toEqual(levels[1][0].symbols);
  });

  it("groups letter levels into vowels, consonants, and mixed practice", () => {
    const spanishLevels = createLocalTraceLevels("es", "letters");
    const englishLevels = createLocalTraceLevels("en", "letters");

    expect(Object.keys(spanishLevels)).toHaveLength(15);
    expect(spanishLevels[1][0].symbols).toEqual(["A", "E", "I", "O", "U"]);
    expect(spanishLevels[5][0].symbols).toEqual(["U", "E", "O", "A", "I"]);
    expect(spanishLevels[6][0].symbols).toEqual(["B", "C", "D", "F", "G"]);
    expect(spanishLevels[8][0].symbols).toContain("Ñ");
    expect(spanishLevels[11][0].symbols).toContain("B");
    expect(spanishLevels[11][0].symbols).toContain("A");
    expect(Object.values(spanishLevels).every(isValidTraceLevel)).toBe(true);
    expect(Object.keys(englishLevels)).toHaveLength(15);
    expect(englishLevels[10][0].symbols).toEqual(["W", "X", "Y", "Z"]);
    expect(englishLevels[15][0].symbols).toContain("Q");
    expect(Object.values(englishLevels).every(isValidTraceLevel)).toBe(true);
  });
});

describe("trace board data", () => {
  it("accepts unique symbols and rejects malformed levels", () => {
    expect(isValidTraceLevel([{
      gridSize: 7,
      symbols: ["A", "E", "I", "O", "U"],
    }])).toBe(true);
    expect(isValidTraceLevel([{
      gridSize: 7,
      symbols: ["10", "11", "12"],
    }])).toBe(true);
    expect(isValidTraceLevel([{
      gridSize: 7,
      symbols: ["A", "A"],
    }])).toBe(false);
    expect(isValidTraceLevel([])).toBe(false);
  });

  it("places targets in distinct, randomized cells", () => {
    const symbols = Array.from({ length: 10 }, (_, index) => String(index));
    const first = createTraceTargets(symbols, 1, "number-tracing", 7, 17);
    const second = createTraceTargets(symbols, 1, "number-tracing", 7, 17);
    const differentLayout = createTraceTargets(symbols, 1, "number-tracing", 7, 18);
    const route = createTraceRoute(7, `number-tracing:1:${symbols.join("")}:17`);
    const targetRouteIndices = first.map((target) => route.findIndex((cell) => (
      target.x === cell.x + 0.5 && target.y === cell.y + 0.5
    )));

    expect(first).toEqual(second);
    expect(new Set(first.map(({ x, y }) => `${x},${y}`)).size).toBe(10);
    expect(first.every(({ x, y }) => x > 0 && x < 7 && y > 0 && y < 7)).toBe(true);
    expect(differentLayout).not.toEqual(first);
    expect(targetRouteIndices.every((index, position) => (
      index >= 0 && (position === 0 || index > targetRouteIndices[position - 1])
    ))).toBe(true);
  });

  it("generates a unique, adjacent route that spans each board", () => {
    [4, 7, 10].forEach((gridSize) => {
      Array.from({ length: 32 }, (_, seed) => (
        createTraceRoute(gridSize, `route-${gridSize}-${seed}`)
      )).forEach((route) => {
        expect(route).toHaveLength(gridSize ** 2);
        expect(new Set(route.map(({ x, y }) => `${x},${y}`)).size).toBe(gridSize ** 2);
        expect(route.slice(1).every((cell, index) => (
          Math.abs(cell.x - route[index].x) + Math.abs(cell.y - route[index].y) === 1
        ))).toBe(true);
      });
    });
  });

  it("creates only horizontal and vertical trace segments", () => {
    const start = { x: 1, y: 1 };
    const horizontalCells = getOrthogonalCellPath(start, { x: 4, y: 3 }, "x");
    const turnStart = horizontalCells[horizontalCells.length - 1];
    const verticalCells = getOrthogonalCellPath(turnStart, { x: 4, y: 3 }, "y");
    const path = [start, ...horizontalCells, ...verticalCells];

    expect(path).toEqual([
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
      { x: 4, y: 1 },
      { x: 4, y: 2 },
      { x: 4, y: 3 },
    ]);
    expect(path.slice(1).every((cell, index) => (
      Math.abs(cell.x - path[index].x) + Math.abs(cell.y - path[index].y) === 1
    ))).toBe(true);
    expect(getTraceCell({ x: 3.99, y: 4.01 }, 7)).toEqual({ x: 3, y: 4 });
  });

  it("keeps pointer coordinates on the board when dragging across its edges", () => {
    expect(clampTracePoint({ x: -0.2, y: 2.5 }, 7)).toEqual({ x: 0, y: 2.5 });
    expect(clampTracePoint({ x: 7.3, y: 7 }, 7)).toEqual({ x: 7, y: 7 });
    expect(getTraceCell(clampTracePoint({ x: 7, y: 7 }, 7), 7)).toEqual({ x: 6, y: 6 });
  });

  it("detects when a pointer segment passes through a target", () => {
    expect(isNearTraceSegment(
      { x: 2, y: 1 },
      { x: 1, y: 1 },
      { x: 3, y: 1 },
    )).toBe(true);
    expect(isNearTraceSegment(
      { x: 2, y: 2 },
      { x: 1, y: 1 },
      { x: 3, y: 1 },
    )).toBe(false);
  });

  it("allows straight continuation but rejects crossing or retracing the path", () => {
    expect(doesTraceSelfIntersect(
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      [{ x: 0, y: 1 }, { x: 1, y: 1 }],
    )).toBe(false);
    expect(doesTraceSelfIntersect(
      { x: 1, y: 1 },
      { x: 0, y: 1 },
      [{ x: 0, y: 1 }, { x: 1, y: 1 }],
    )).toBe(true);
    expect(doesTraceSelfIntersect(
      { x: 2, y: 1 },
      { x: 0, y: 1 },
      [{ x: 0, y: 0 }, { x: 2, y: 2 }, { x: 2, y: 1 }],
    )).toBe(true);
  });
});
