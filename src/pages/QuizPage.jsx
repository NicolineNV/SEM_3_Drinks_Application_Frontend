import { useEffect, useState } from "react";
import {
  getFamilies,
  getFlavorTags,
  getSpirits,
  postQuiz,
} from "../api/apiFacade";
import Button from "../components/Button";
import FamilyStep from "../components/quiz/FamilyStep";
import SpiritStep from "../components/quiz/SpiritStep";
import TasteStep from "../components/quiz/TasteStep";
import ResultPage from "./ResultPage";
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
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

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
          setAnswers((previous) => ({
            ...previous,
            tasteAnswers: Object.fromEntries(
              flavorTags.map((tag) => [tag.id, 3]),
            ),
          }));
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stepIndex, result]);

  function updateAnswers(changes) {
    setAnswers((previous) => ({ ...previous, ...changes }));
  }

  function updateTaste(tagId, value) {
    setAnswers((previous) => ({
      ...previous,
      tasteAnswers: { ...previous.tasteAnswers, [tagId]: value },
    }));
  }

  function restart() {
    setResult(null);
    setStepIndex(0);
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const cocktail = await postQuiz(answers);
      setResult(cocktail);
    } catch (err) {
      setSubmitError(
        err.status === 404
          ? "No drink matched your answers. Try another spirit or family."
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return <ResultPage cocktail={result} onRestart={restart} />;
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

      {step === "taste" && (
        <TasteStep
          flavorTags={options.flavorTags}
          values={answers.tasteAnswers}
          onCharge={updateTaste}
        />
      )}

      {step === "spirit" && (
        <SpiritStep
          spirits={options.spirits}
          selectedId={answers.spiritId}
          onSelect={(id) => updateAnswers({ spiritId: id })}
        />
      )}

      {submitError && (
        <p role="alert" className={styles.error}>
          {submitError}
        </p>
      )}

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

        {isLast ? (
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Finding your drink..." : "Find my drink →"}
          </Button>
        ) : (
          <Button
            onClick={() => setStepIndex(stepIndex + 1)}
            disabled={!canContinue}
          >
            Next →
          </Button>
        )}
      </div>
    </main>
  );
}

export default QuizPage;
