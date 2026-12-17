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
    .map((step) => step.replace(/^step\s*\d+\s*/i, ""))
    .filter(Boolean);
}

export function parseMeasures(description) {
  return description
    .split("\n")
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);
}

const GLASS_BY_FAMILY = {
  "Alcohol-Free": "flute",
  Cocktails: "martini",
  "Coffee & Dessert Drinks": "flute",
  "Mixed Drinks": "highball",
  "Party & Punch": "highball",
  Shots: "rocks",
};

export function glassForFamily(family) {
  return GLASS_BY_FAMILY[family] ?? "highball";
}
