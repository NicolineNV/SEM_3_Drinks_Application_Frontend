const API_URL = "https://drinksapi.nvisby.com/api/v1";

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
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
