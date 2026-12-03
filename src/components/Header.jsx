import styles from "./Header.module.css";
import Button from "./Button";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          Drinks
        </a>

        <nav aria-label="Main menu" className={styles.nav}>
          <a href="/" className={styles.link}>
            Home
          </a>
          <a href="/library" className={styles.link}>
            Library
          </a>
        </nav>

        <Button href="/quiz">Find my drink →</Button>
      </div>
    </header>
  );
}

export default Header;
