import { Link } from "react-router";
import GlassIcon from "./GlassIcon";
import Tag from "./Tag";
import { getIngredients, glassForFamily } from "../utils/cocktail";
import styles from "./DrinkCard.module.css";

function DrinkCard({ cocktail, children }) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <GlassIcon shape={glassForFamily(cocktail.cocktailFamily)} size={48} />
        {children}
      </div>

      <h2 className={styles.name}>
        <Link to={`/drinks/${cocktail.id}`}>{cocktail.name}</Link>
      </h2>
      <p className={styles.family}>{cocktail.cocktailFamily}</p>

      <div className={styles.tags}>
        {getIngredients(cocktail).map((ingredient) => (
          <Tag key={ingredient}>{ingredient}</Tag>
        ))}
      </div>
    </article>
  );
}

export default DrinkCard;
