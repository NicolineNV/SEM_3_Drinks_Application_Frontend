import ChoiceCard from "./ChoiceCard";
import GlassIcon from "../GlassIcon";
import { glassForFamily } from "../../utils/cocktail";
import styles from "./QuizStep.module.css";

function FamilyStep({ families, selectedId, onSelect }) {
  return (
    <>
      <h1 className={styles.question}>
        What kind of drink are you in the mood for?
      </h1>

      <div className={styles.grid}>
        {families.map((family) => (
          <ChoiceCard
            key={family.id}
            icon={<GlassIcon shape={glassForFamily(family.name)} size={56} />}
            title={family.name}
            description={family.description}
            selected={family.id === selectedId}
            onClick={() => onSelect(family.id)}
          />
        ))}
      </div>
    </>
  );
}

export default FamilyStep;
