const API_URL = "https://drinksapi.nvisby.com/api/v1";

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export function postQuiz(answers) {
  return fetchJson("/quiz", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(answers),
  });
}

export function getFamilies() {
  return fetchJson("/families");
}

export function getSpirits() {
  return fetchJson("/spirits");
}

export function getFlavorTags() {
  return fetchJson("/flavor-tags");
}

export function getCocktail(id) {
  return fetchJson(`/cocktails/${id}`);
}
