import { useEffect, useState } from "react";
import { getFamilies, getFlavorTags, getSpirits } from "../api/apiFacade";
import Button from "../components/Button";
import FamilyStep from "../components/quiz/FamilyStep";
import styles from "./QuizPage.module.css";

const STEPS = ["family", "taste", "spirit"];

function QuizPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    cocktailFamilyId: null,
    spiritId: null,
    tasteAnswers: {},
  });
  const [options, setOptions] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadOptions() {
      try {
        const [families, spirits, flavorTags] = await Promise.all([
          getFamilies(),
          getSpirits(),
          getFlavorTags(),
        ]);
        if (!ignore) {
          setOptions({ families, spirits, flavorTags });
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      }
    }

    loadOptions();

    return () => {
      ignore = true;
    };
  }, []);

  function updateAnswers(changes) {
    setAnswers((previous) => ({ ...previous, ...changes }));
  }

  if (error) {
    return (
      <main className={styles.page}>
        <p>Could not load the quiz: {error}</p>
      </main>
    );
  }

  if (!options) {
    return (
      <main className={styles.page}>
        <p>Loading...</p>
      </main>
    );
  }

  const step = STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;
  const canContinue = step !== "family" || answers.cocktailFamilyId !== null;

  return (
    <main className={styles.page}>
      <p className="eyebrow">
        Question {stepIndex + 1} of {STEPS.length}
      </p>

      {step === "family" && (
        <FamilyStep
          families={options.families}
          selectedId={answers.cocktailFamilyId}
          onSelect={(id) => updateAnswers({ cocktailFamilyId: id })}
        />
      )}
      {step === "taste" && <p>Taste question coming later</p>}
      {step === "spirit" && <p>Spirit question coming later</p>}

      <div className={styles.progress} aria-hidden="true">
        {STEPS.map((name, index) => {
          <span
            key={name}
            className={index <= stepIndex ? styles.segmentDone : styles.segment}
          />;
        })}
      </div>

      <div className={styles.navigation}>
        <Button
          variant="text"
          onClick={() => setStepIndex(stepIndex - 1)}
          disabled={isFirst}
        >
          ← Back
        </Button>
        <Button
          onClick={() => setStepIndex(stepIndex + 1)}
          disabled={!canContinue || isLast}
        >
          Next →
        </Button>
      </div>
    </main>
  );
}

export default QuizPage;
