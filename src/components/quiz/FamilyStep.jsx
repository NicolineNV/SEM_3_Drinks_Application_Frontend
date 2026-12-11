import GlassIcon from "../GlassIcon";
import { glassForFamily } from "../../utils/cocktail";
import styles from "./FamilyStep.module.css";

function FamilyStep({ families, selectedId, onSelect }) {
  return (
    <>
      <h1 className={styles.question}>
        What kind of drink are you in the mood for?
      </h1>

      <div className={styles.grid}>
        {families.map((family) => {
          const isSelected = family.id === selectedId;

          return (
            <button
              key={family.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(family.id)}
              className={`${styles.card} ${isSelected ? styles.selected : ""}`}
            >
              <GlassIcon shape={glassForFamily(family.name)} size={56} />
              <span className={styles.name}>{family.name}</span>
              <span className={styles.description}>{family.description}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export default FamilyStep;
