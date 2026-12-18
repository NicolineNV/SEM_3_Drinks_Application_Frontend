import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import styles from "./Header.module.css";
import Button from "./Button";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function Header() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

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
          {isAdmin && (
            <NavLink to="/admin" className={navClass}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className={styles.account}>
          {isLoggedIn ? (
            <>
              <NavLink to="/profile" className={navClass}>
                My drinks
              </NavLink>
              <Button variant="text" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <NavLink to="/login" className={navClass}>
              Log in
            </NavLink>
          )}
          <Button href="/quiz">Find my drink →</Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
