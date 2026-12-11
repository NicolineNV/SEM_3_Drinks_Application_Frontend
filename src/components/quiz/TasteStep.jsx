import styles from "./TasteStep.module.css";

const LABELS = ["Not at all", "A little", "Medium", "Quite a lot", "Very much"];

function TasteStep({ flavorTags, values, onCharge }) {
  return (
    <>
      <h1 className={styles.question}>How much do you like each taste?</h1>
      <p className={styles.hint}>
        Drag the sliders. 1 is not at all, 5 is very much.
      </p>

      <div className={styles.panel}>
        {flavorTags.map((tag) => {
          const value = values[tag.id];
          const inputId = `taste-${tag.id}`;

          return (
            <div key={tag.id} className={styles.row}>
              <label htmlFor={inputId} className={styles.label}>
                <span className="eyebrow">{tag.name}</span>
                {tag.description && (
                  <span className={styles.description}>{tag.description}</span>
                )}
              </label>

              <input
                id={inputId}
                type="range"
                min="1"
                max="5"
                step="1"
                value={value}
                onChange={(event) =>
                  onCharge(tag.id, Number(event.target.value))
                }
                className={styles.slider}
              />

              <output htmlFor={inputId} className={styles.value}>
                <span className={styles.number}>{value}</span>
                <span className={styles.word}>{LABELS[value - 1]}</span>
              </output>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default TasteStep;
