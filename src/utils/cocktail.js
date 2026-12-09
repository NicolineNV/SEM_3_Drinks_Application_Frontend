export function getIngredients(cocktail) {
  return [
    cocktail.spirit,
    cocktail.liqueur,
    cocktail.mixer,
    cocktail.syrup,
  ].filter(Boolean);
}

export function splitInstructions(text) {
  return text
    .split(".")
    .map((step) => step.trim())
    .filter(Boolean);
}

export function parseMeasures(description) {
  return description
    .split("\n")
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);
}

const GLASS_BY_FAMILY = {
  Beer: "highball",
  Cocktail: "martini",
  "Coffee / Tea": "highball",
  "Homemade Liqueur": "martini",
  Mocktails: "flute",
  "Ordinary Drink": "rocks",
  "Other / Unknown": "rocks",
  "Punch / Party Drink": "flute",
  Shake: "flute",
  Shot: "rocks",
  "Soft Drink": "highball",
};

export function glassForFamily(family) {
  return GLASS_BY_FAMILY[family] ?? "highball";
}
