import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import {
  createCocktail,
  getFamilies,
  getGarnishes,
  getLiqueurs,
  getMixers,
  getSpirits,
  getSyrups,
} from "../api/apiFacade";

import Button from "../components/Button";
import SelectField from "../components/SelectField";
import TextField from "../components/TextField";

import styles from "./AdminPage.module.css";

const EMPTY_FORM = {
  name: "",
  measures: "",
  instructions: "",
  cocktailFamilyId: "",
  spiritId: "",
  liqueurId: "",
  mixerId: "",
  syrupId: "",
  garnishId: "",
};

const ALCOHOL_FREE_FAMILY = "Alcohol-Free";
const ALCOHOLIC_MIXERS = ["Sparkling Wine", "Beer", "Red Wine"];

const INGREDIENT_SLOTS = [
  { name: "spiritId", label: "Spirit", optionsKey: "spirits", alcoholic: true },
  {
    name: "liqueurId",
    label: "Liqueur",
    optionsKey: "liqueurs",
    alcoholic: true,
  },
  { name: "mixerId", label: "Mixer", optionsKey: "mixers" },
  { name: "syrupId", label: "Syrup", optionsKey: "syrups" },
  { name: "garnishId", label: "Garnish", optionsKey: "garnishes" },
];

function toId(value) {
  return value === "" ? null : Number(value);
}

function formatMeasures(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => (line.startsWith("-") ? line : `- ${line}`))
    .join("\n");
}

function AdminPage() {
  const [options, setOptions] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;

    async function loadOptions() {
      try {
        const [families, spirits, liqueurs, mixers, syrups, garnishes] =
          await Promise.all([
            getFamilies(),
            getSpirits(),
            getLiqueurs(),
            getMixers(),
            getSyrups(),
            getGarnishes(),
          ]);
        if (!ignore) {
          setOptions({
            families,
            spirits,
            liqueurs,
            mixers,
            syrups,
            garnishes,
          });
        }
      } catch {
        if (!ignore) setLoadError("Could not load the form options.");
      }
    }

    loadOptions();

    return () => {
      ignore = true;
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => {
      const next = { ...previous, [name]: value };

      if (name === "cocktailFamilyId" && isAlcoholFreeFamily(value)) {
        next.spiritId = "";
        next.liqueurId = "";
        if (isAlcoholicMixer(next.mixerId)) {
          next.mixerId = "";
        }
      }
      return next;
    });
  }

  function isAlcoholFreeFamily(familyId) {
    const family = options.families.find((f) => String(f.id) === familyId);
    return family?.name === ALCOHOL_FREE_FAMILY;
  }

  function isAlcoholicMixer(mixerId) {
    const mixer = options.mixers.find((m) => String(m.id) === mixerId);
    return ALCOHOLIC_MIXERS.includes(mixer?.name);
  }

  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Give the drink a name.";
    if (!form.cocktailFamilyId) newErrors.cocktailFamilyId = "Choose a family.";
    if (!form.measures.trim())
      newErrors.measures = "List the ingredients and amounts.";
    if (!form.instructions.trim())
      newErrors.instructions = "Describe how to make the drink.";

    const alcoholFree = isAlcoholFreeFamily(form.cocktailFamilyId);
    const ingredientIds = alcoholFree
      ? [form.mixerId, form.syrupId]
      : [form.spiritId, form.liqueurId, form.mixerId, form.syrupId];

    if (!ingredientIds.some(Boolean)) {
      newErrors.ingredients = alcoholFree
        ? "A drink needs at least one mixer or syrup."
        : "A drink needs at least one spirit, liqueur, mixer or syrup.";
    }
    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const alcoholFree = isAlcoholFreeFamily(form.cocktailFamilyId);

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    setServerError(null);

    try {
      const created = await createCocktail({
        name: form.name.trim(),
        description: formatMeasures(form.measures),
        instructions: form.instructions.trim(),
        cocktailFamilyId: Number(form.cocktailFamilyId),
        spiritId: alcoholFree ? null : toId(form.spiritId),
        liqueurId: alcoholFree ? null : toId(form.liqueurId),
        mixerId: toId(form.mixerId),
        syrupId: toId(form.syrupId),
        garnishId: toId(form.garnishId),
      });
      navigate(`/drinks/${created.id}`);
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        setServerError("You need to be logged in as admin to add drinks.");
      } else if (err.status === 400 || err.status === 409) {
        setServerError(err.message);
      } else {
        setServerError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loadError) {
    return (
      <main className={styles.page}>
        <p>{loadError}</p>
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

  const showAlcoholFreeFrom = isAlcoholFreeFamily(form.cocktailFamilyId);
  const visibleSlots = showAlcoholFreeFrom
    ? INGREDIENT_SLOTS.filter((slot) => !slot.alcoholic)
    : INGREDIENT_SLOTS;

  function getSlotOptions(slot) {
    const all = options[slot.optionsKey];
    if (showAlcoholFreeFrom && slot.name === "mixerId") {
      return all.filter((mixer) => !ALCOHOLIC_MIXERS.includes(mixer.name));
    }
    return all;
  }

  return (
    <main className={styles.page}>
      <p className="eyebrow">Admin</p>
      <h1 className={styles.title}>Add a new drink</h1>

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <section className={styles.section}>
          <h2 className="eyebrow">Basics</h2>
          <TextField
            id="name"
            name="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <SelectField
            id="cocktailFamilyId"
            name="cocktailFamilyId"
            label="Family"
            placeholder="Choose a family"
            options={options.families}
            value={form.cocktailFamilyId}
            onChange={handleChange}
            error={errors.cocktailFamilyId}
          />
        </section>

        <section className={styles.section}>
          <h2 className="eyebrow">Ingredients</h2>
          <p className={styles.hint}>
            {showAlcoholFreeFrom
              ? "Alcohol-free drinks can't contain spirit or liqueur. Choose at least one mixer or syrup. " +
                "You don't necessarily need to choose one of each. Garnish is optional."
              : "Choose at least one spirit, liqueur, mixer or syrup. " +
                "You don't necessarily need to choose one of each. Garnish is optional."}
          </p>
          {errors.ingredients && (
            <p role="alert" className={styles.error}>
              {errors.ingredients}
            </p>
          )}

          <div className={styles.slots}>
            {visibleSlots.map((slot) => (
              <SelectField
                key={slot.name}
                id={slot.name}
                name={slot.name}
                label={slot.label}
                placeholder="None"
                options={getSlotOptions(slot)}
                value={form[slot.name]}
                onChange={handleChange}
              />
            ))}
          </div>

          <TextField
            multiline
            rows={6}
            id="measures"
            name="measures"
            label="Ingredients and amounts (one per line)"
            placeholder={"5 cl Gin\n2.5 cl Fresh lemon juice\n1 Egg white"}
            value={form.measures}
            onChange={handleChange}
            error={errors.measures}
          />
        </section>

        <section className={styles.section}>
          <h2 className="eyebrow">Method</h2>
          <TextField
            multiline
            rows={5}
            id="instructions"
            name="instructions"
            label="Instructions"
            value={form.instructions}
            onChange={handleChange}
            error={errors.instructions}
          />
        </section>

        {serverError && (
          <p role="alert" className={styles.serverError}>
            {serverError}
          </p>
        )}

        <div className={styles.actions}>
          <Button href="/" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save drink"}
          </Button>
        </div>
      </form>
    </main>
  );
}

export default AdminPage;
