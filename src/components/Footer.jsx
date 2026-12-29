import { Link } from "react-router";
import styles from "./Footer.module.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.logo}>Drinks</p>
          <p className={styles.tagline}>Your personal cocktail book.</p>
        </div>

        <nav aria-label="Footer" className={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/quiz">Find a drink</Link>
          <Link to="/library">Library</Link>
          <a href="https://nvisby.com">About the developer</a>
        </nav>

        <div className={styles.small}>
          <p>Recipes based on data from TheCocktailDB.</p>
          <p>Please drink responsibly.</p>
          <p>© {year} Nicoline Visby · Student project</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
