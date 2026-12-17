import { fallbackCategories, fallbackGames } from "./gameCatalogFallback";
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
});
