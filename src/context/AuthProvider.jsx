import { useState } from "react";
import { clearAuth, getSavedUser, getToken, saveAuth } from "../api/apiFacade";
import { AuthContext } from "./AuthContext";

function isTokenExpired(token) {
  try {
    const payloadPart = token
      .split(".")[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const payload = JSON.parse(atob(payloadPart));
    return payload.exp ? payload.exp * 1000 < Date.now() : false;
  } catch {
    return true;
  }
}

function loadInitialUser() {
  const token = getToken();
  if (!token || isTokenExpired(token)) {
    clearAuth();
    return null;
  }
  return getSavedUser();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadInitialUser);

  function loginUser(authResponse) {
    saveAuth(authResponse);
    setUser(authResponse.user);
  }

  function logout() {
    clearAuth();
    setUser(null);
  }

  const value = {
    user,
    isLoggedIn: user !== null,
    isAdmin: user?.role === "ADMIN",
    loginUser,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
