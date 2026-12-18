import {
  fallbackCategories,
  fallbackGames,
  getFallbackGames,
} from "./gameCatalogFallback";
import { getAchievementTitles } from "../config/gameAccess";
import englishTranslations from "../../public/data/en.json";
import spanishTranslations from "../../public/data/es.json";

describe("fallback game catalog", () => {
  it("provides at least six games and a coming-soon card for every category", () => {
    fallbackCategories.forEach(({ id }) => {
      const categoryGames = fallbackGames.filter((game) => game.category_id === id);

      expect(categoryGames.length).toBeGreaterThanOrEqual(6);
      expect(categoryGames.some((game) => !game.route)).toBe(true);
    });
  });

  it("provides localized labels for every catalog card", () => {
    [englishTranslations, spanishTranslations].forEach((translations) => {
      fallbackGames.forEach(({ key }) => {
        expect(translations.home.games[key]?.title).toBeTruthy();
        expect(translations.home.games[key]?.description).toBeTruthy();
      });
    });
  });

  it("assigns points and an alternate achievement to every upcoming game", () => {
    const upcomingGames = getFallbackGames(spanishTranslations)
      .filter((game) => !game.route);
    const achievementTitles = getAchievementTitles(spanishTranslations);

    expect(upcomingGames.length).toBeGreaterThan(0);
    upcomingGames.forEach((game) => {
      expect(game.unlockPoints).toBeGreaterThan(0);
      expect(achievementTitles[game.unlockAchievement]).toBeTruthy();
    });
  });

  it("shows points and an alternate achievement for tracing and word games", () => {
    const games = getFallbackGames(spanishTranslations);
    const numberTracing = games.find((game) => game.id === "number-tracing");
    const letterTracing = games.find((game) => game.id === "letter-tracing");
    const scrambledWords = games.find((game) => game.id === "scrambled-words");
    const achievementTitles = getAchievementTitles(spanishTranslations);

    [numberTracing, letterTracing, scrambledWords].forEach((game) => {
      expect(game.unlockPoints).toBeGreaterThan(0);
      expect(achievementTitles[game.unlockAchievement]).toBeTruthy();
    });
  });
});
