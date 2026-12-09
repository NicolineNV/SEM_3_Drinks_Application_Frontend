import Button from "../components/Button";
import GlassIcon from "../components/GlassIcon";
import IngredientList from "../components/IngredientList";

import {
  parseMeasures,
  splitInstructions,
  glassForFamily,
} from "../utils/cocktail";

import styles from "./RecipePage.module.css";

function RecipePage({ cocktail }) {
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
        <Button>Save drink</Button>
      </section>
    </main>
  );
}

export default RecipePage;
