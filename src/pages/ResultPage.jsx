import Button from "../components/Button";
import ShareButton from "../components/ShareButton";
import GlassIcon from "../components/GlassIcon";
import Tag from "../components/Tag";

import { getIngredients, glassForFamily } from "../utils/cocktail";
import styles from "./ResultPage.module.css";

function ResultPage({ cocktail, onRestart }) {
  const tags = getIngredients(cocktail);

  return (
    <main className={styles.page}>
      <p className="eyebrow">Your quiz is done</p>
      <h1 className={styles.title}>We found the perfect drink for you</h1>

      <article className={styles.card}>
        <GlassIcon shape={glassForFamily(cocktail.cocktailFamily)} size={96} />

        <div className={styles.body}>
          <h2 className={styles.name}>{cocktail.name}</h2>
          <p className={styles.family}>{cocktail.cocktailFamily}</p>

          <div className={styles.tags}>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          <div className={styles.actions}>
            <Button href={`/drinks/${cocktail.id}`}>
              See the full recipe →
            </Button>
            <Button variant="secondary" onClick={onRestart}>
              Try again
            </Button>
            <ShareButton
              title={cocktail.name}
              path={`/drinks/${cocktail.id}`}
            />
          </div>
        </div>
      </article>
    </main>
  );
}

export default ResultPage;
