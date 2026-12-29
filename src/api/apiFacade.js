const API_URL = import.meta.env.VITE_API_URL;

const TOKEN_KEY = "token";
const USER_KEY = "user";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveAuth({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function fetchJson(path, options = {}) {
  const headers = { ...options.headers };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const body = await response.json();
      if (body?.message) {
        message = body.message;
      }
    } catch {
      // Response had no JSON-body
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function postQuiz(answers) {
  return fetchJson("/quiz", {
    method: "POST",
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

export function login(username, password) {
  return fetchJson("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function register(username, email, password) {
  return fetchJson("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, email, password }),
  });
}

export function getFavorites() {
  return fetchJson("/favorites");
}

export function addFavorite(cocktailId) {
  return fetchJson(`/favorites/${cocktailId}`, { method: "POST" });
}

export function removeFavorite(cocktailId) {
  return fetchJson(`/favorites/${cocktailId}`, { method: "DELETE" });
}

export function getLiqueurs() {
  return fetchJson("/liqueurs");
}

export function getMixers() {
  return fetchJson("/mixers");
}

export function getSyrups() {
  return fetchJson("/syrups");
}

export function getGarnishes() {
  return fetchJson("/garnishes");
}

export function createCocktail(cocktail) {
  return fetchJson("/cocktails", {
    method: "POST",
    body: JSON.stringify(cocktail),
  });
}

export function getCocktails() {
  return fetchJson("/cocktails");
}
