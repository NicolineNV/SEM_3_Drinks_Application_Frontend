import ChoiceCard from "./ChoiceCard";
import GlassIcon from "../GlassIcon";
import styles from "./QuizStep.module.css";

const NO_PREFERENCE = {
  id: null,
  name: "No preference",
  description: "Let the taste decide",
};

function SpiritStep({ spirits, selectedId, onSelect }) {
  const choices = [...spirits, NO_PREFERENCE];

  return (
    <>
      <h1 className={styles.question}>Which spirit should be in your drink?</h1>
      <div className={styles.grid}>
        {choices.map((spirit) => (
          <ChoiceCard
            key={spirit.id ?? "none"}
            icon={<GlassIcon shape="bottle" size={56} />}
            title={spirit.name}
            description={spirit.description}
            selected={spirit.id === selectedId}
            onClick={() => onSelect(spirit.id)}
          />
        ))}
      </div>
    </>
  );
}

export default SpiritStep;
