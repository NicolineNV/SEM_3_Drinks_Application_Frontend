import styles from "./Button.module.css";
import { Link } from "react-router";

function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  disabled = false,
}) {
  const className = `${styles.button} ${styles[variant]}`;

  if (href) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );
}

export default Button;
