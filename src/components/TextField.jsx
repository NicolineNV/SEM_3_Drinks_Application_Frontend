import styles from "./TextField.module.css";

function TextField({ id, label, error, multiline = false, ...inputProps }) {
  const errorId = `${id}-error`;
  const Element = multiline ? "textarea" : "input";

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Element
        id={id}
        className={`${styles.input} ${error ? styles.invalid : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;
