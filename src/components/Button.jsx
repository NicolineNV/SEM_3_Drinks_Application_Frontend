import styles from "./Button.module.css";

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
      <a href={href} className={className}>
        {children}
      </a>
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
