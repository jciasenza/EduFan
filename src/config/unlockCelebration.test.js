import { getNewlyUnlockedItems } from "./unlockCelebration";

describe("getNewlyUnlockedItems", () => {
  it("returns newly available categories, games, and achievements", () => {
    expect(getNewlyUnlockedItems(
      {
        categories: ["math"],
        games: ["addition"],
        achievements: ["first_level"],
      },
      {
        categories: ["math", "stories"],
        games: ["addition", "number-series"],
        achievements: ["first_level", "25_points"],
      },
    )).toEqual({
      categories: ["stories"],
      games: ["number-series"],
      achievements: ["25_points"],
    });
  });

  it("does not report existing items or duplicates as new", () => {
    expect(getNewlyUnlockedItems(
      { categories: ["math"], games: [], achievements: [] },
      { categories: ["math", "math"], games: [], achievements: [] },
    )).toEqual({
      categories: [],
      games: [],
      achievements: [],
    });
  });
});
