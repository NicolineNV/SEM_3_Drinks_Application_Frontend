import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getCocktail } from "../api/apiFacade";

import Button from "../components/Button";
import FavoriteButton from "../components/FavoriteButton";
import ShareButton from "../components/ShareButton";
import GlassIcon from "../components/GlassIcon";
import IngredientList from "../components/IngredientList";

import {
  parseMeasures,
  splitInstructions,
  glassForFamily,
} from "../utils/cocktail";

import styles from "./RecipePage.module.css";

function RecipePage() {
  const { id } = useParams();
  const isValidId = /^\d+$/.test(id);
  const [cocktail, setCocktail] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isValidId) return;

    let ignore = false;

    async function loadCocktail() {
      try {
        const data = await getCocktail(id);
        if (!ignore) {
          setCocktail(data);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.status === 404 || err.status === 400
              ? "We couldn't find that drink."
              : "Something went wrong.",
          );
        }
      }
    }

    loadCocktail();

    return () => {
      ignore = true;
    };
  }, [id, isValidId]);

  if (!isValidId) {
    return (
      <main className={styles.message}>
        <p>We couldn't find that drink.</p>
        <Button href="/library">Browse the library</Button>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.message}>
        <p>{error}</p>
        <Button href="/quiz">Take the quiz</Button>
      </main>
    );
  }

  if (!cocktail) {
    return (
      <main className={styles.message}>
        <p>Loading...</p>
      </main>
    );
  }

  const ingredients = parseMeasures(cocktail.description);
  const steps = splitInstructions(cocktail.instructions);

  return (
    <main className={styles.page}>
      <section className={`${styles.column} ${styles.intro}`}>
        <GlassIcon shape={glassForFamily(cocktail.cocktailFamily)} size={120} />
        <h1 className={styles.name}>{cocktail.name}</h1>
        <p className={styles.description}>{cocktail.cocktailFamily}</p>
      </section>

      <section className={`${styles.column} ${styles.ingredients}`}>
        <h2 className="eyebrow">Ingredients</h2>
        <IngredientList ingredients={ingredients} />

        {cocktail.garnish && (
          <>
            <h2 className="eyebrow">Garnish</h2>
            <p className={styles.detail}>{cocktail.garnish}</p>
          </>
        )}
      </section>

      <section className={`${styles.column} ${styles.method}`}>
        <h2 className="eyebrow">Method</h2>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
        <div className={styles.actions}>
          <FavoriteButton cocktailId={cocktail.id} />
          <ShareButton title={cocktail.name} path={`/drinks/${cocktail.id}`} />
        </div>
      </section>
    </main>
  );
}

export default RecipePage;
