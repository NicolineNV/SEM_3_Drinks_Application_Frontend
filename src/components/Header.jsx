import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function Header() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/");
  }

  function closeMenuOnSelect(event) {
    if (event.target.closest("a, button")) {
      setIsOpen(false);
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Drinks
        </Link>

        <div
          id="main-menu"
          className={`${styles.menu} ${isOpen ? styles.menuOpen : ""}`}
          onClick={closeMenuOnSelect}
        >
          <nav aria-label="Main menu" className={styles.nav}>
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/quiz" className={navClass}>
              Find a drink
            </NavLink>
            <NavLink to="/library" className={navClass}>
              Library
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
            <ThemeToggle />
          </div>
        </div>

        <div className={styles.actions}>
          <Button href="/quiz">Find my drink →</Button>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={isOpen}
            aria-controls="main-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {isOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
