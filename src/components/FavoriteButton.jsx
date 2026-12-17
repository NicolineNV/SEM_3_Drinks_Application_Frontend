import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { addFavorite, getFavorites, removeFavorite } from "../api/apiFacade";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";
import styles from "./FavoriteButton.module.css";

function FavoriteButton({ cocktailId }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const [isSaved, setIsSaved] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) return;

    let ignore = false;

    async function checkIfSaved() {
      try {
        const favorites = await getFavorites();
        if (!ignore) {
          setIsSaved(favorites.some((favorite) => favorite.id === cocktailId));
        }
      } catch {
        // Not critical: button just shows "Save drink"
      }
    }

    checkIfSaved();

    return () => {
      ignore = true;
    };
  }, [cocktailId, isLoggedIn]);

  async function handleClick() {
    setIsBusy(true);
    setError(null);
    try {
      if (isSaved) {
        await removeFavorite(cocktailId);
        setIsSaved(false);
      } else {
        await addFavorite(cocktailId);
        setIsSaved(true);
      }
    } catch (err) {
      setError(
        err.status === 401
          ? "Your session has expired. Please log in again."
          : "Could not update your saved drinks.",
      );
    } finally {
      setIsBusy(false);
    }
  }

  if (!isLoggedIn) {
    return (
      <Button href="/login" state={{ from: location }} variant="secondary">
        Log in to save this drink
      </Button>
    );
  }

  return (
    <div className={styles.wrapper}>
      <Button
        onClick={handleClick}
        disabled={isBusy}
        variant={isSaved ? "secondary" : "primary"}
      >
        {isSaved ? "♥ Saved" : "♡ Save drink"}
      </Button>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FavoriteButton;
