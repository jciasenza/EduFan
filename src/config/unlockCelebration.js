const unlockTypes = ["categories", "games", "achievements"];

export function getNewlyUnlockedItems(previous, current) {
  return Object.fromEntries(unlockTypes.map((type) => [
    type,
    [...new Set(current[type] || [])].filter(
      (id) => !previous[type]?.includes(id),
    ),
  ]));
}
