import styles from "./ChoiceCard.module.css";

function ChoiceCard({ icon, title, description, selected, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`${styles.card} ${selected ? styles.selected : ""}`}
    >
      {icon}
      <span className={styles.name}>{title}</span>
      {description && <span className={styles.description}>{description}</span>}
    </button>
  );
}

export default ChoiceCard;
