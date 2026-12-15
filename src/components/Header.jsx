import { Link, NavLink } from "react-router";
import styles from "./Header.module.css";
import Button from "./Button";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Drinks
        </Link>

        <nav aria-label="Main menu" className={styles.nav}>
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/quiz" className={navClass}>
            Find a drink
          </NavLink>
        </nav>

        <Button href="/quiz">Find my drink →</Button>
      </div>
    </header>
  );
}

export default Header;
