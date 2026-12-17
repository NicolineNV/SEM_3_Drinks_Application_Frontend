import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../api/apiFacade";
import Button from "../components/Button";
import DrinkCard from "../components/DrinkCard";
import { useAuth } from "../context/AuthContext";
import styles from "./ProfilePage.module.css";

function ProfilePage() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadFavorites() {
      try {
        const data = await getFavorites();
        if (!ignore) setFavorites(data);
      } catch {
        if (!ignore) setError("Could not load your saved drinks");
      }
    }

    loadFavorites();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleRemove(cocktailId) {
    try {
      await removeFavorite(cocktailId);
      setFavorites((previous) =>
        previous.filter((cocktail) => cocktail.id !== cocktailId),
      );
    } catch {
      setError("Could not remove the drink. Please try again");
    }
  }

  return (
    <main className={styles.page}>
      <p className="eyebrow">Your profile</p>
      <h1 className={styles.title}>Hi, {user.username}</h1>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      {favorites === null && !error && <p>Loading...</p>}

      {favorites?.length === 0 && (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>You haven't saved any drinks yet</p>
          <p>Take the quiz and press save when you find one you like.</p>
          <Button href="/quiz">Start the quiz</Button>
        </div>
      )}

      {favorites?.length > 0 && (
        <>
          <p className={styles.count}>
            You have saved {favorites.length} drinks.
          </p>
          <div className={styles.grid}>
            {favorites.map((cocktail) => (
              <DrinkCard key={cocktail.id} cocktail={cocktail}>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => handleRemove(cocktail.id)}
                  aria-label={`Remove ${cocktail.name} from saved drinks`}
                >
                  ♥
                </button>
              </DrinkCard>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default ProfilePage;
