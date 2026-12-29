import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { getCocktails, getFamilies, getSpirits } from "../api/apiFacade";
import Button from "../components/Button";
import DrinkCard from "../components/DrinkCard";
import SelectField from "../components/SelectField";
import TextField from "../components/TextField";
import styles from "./LibraryPage.module.css";

const PAGE_SIZE = 24;

function LibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const [cocktails, families, spirits] = await Promise.all([
          getCocktails(),
          getFamilies(),
          getSpirits(),
        ]);
        if (!ignore) {
          const sorted = [...cocktails].sort((a, b) =>
            a.name.localeCompare(b.name),
          );
          setData({ cocktails: sorted, families, spirits });
        }
      } catch {
        if (!ignore) setError("Could not load the recipes.");
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  const query = searchParams.get("q") ?? "";
  const family = searchParams.get("family") ?? "";
  const spirit = searchParams.get("spirit") ?? "";

  function updateParam(name, value) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) {
          next.set(name, value);
        } else {
          next.delete(name);
        }
        return next;
      },
      { replace: true },
    );
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
    setVisibleCount(PAGE_SIZE);
  }

  if (error) {
    return (
      <main className={styles.page}>
        <p>{error}</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className={styles.page}>
        <p>Loading...</p>
      </main>
    );
  }

  const search = query.trim().toLowerCase();
  const filtered = data.cocktails.filter((cocktail) => {
    if (family && cocktail.cocktailFamily !== family) return false;
    if (spirit && cocktail.spirit !== spirit) return false;
    if (search) {
      const text =
        `${cocktail.name} ${cocktail.description ?? ""}`.toLowerCase();
      if (!text.includes(search)) return false;
    }
    return true;
  });
  const visible = filtered.slice(0, visibleCount);
  const spiritOptions = data.spirits.map((s) => ({ id: s.name, name: s.name }));

  return (
    <main className={styles.page}>
      <p className="eyebrow">Library</p>
      <h1 className={styles.title}>All recipes</h1>
      <p className={styles.lead}>
        Already know what you want? Search and filter freely, no quiz needed.
      </p>

      <div className={styles.filters}>
        <TextField
          id="search"
          type="search"
          label="Search"
          placeholder="Name or ingredient"
          value={query}
          onChange={(event) => updateParam("q", event.target.value)}
        />
        <SelectField
          id="spirit"
          label="Spirit"
          placeholder="All spirits"
          options={spiritOptions}
          value={spirit}
          onChange={(event) => updateParam("spirit", event.target.value)}
        />
      </div>

      <div className={styles.chips} role="group" aria-label="Drink family">
        <button
          type="button"
          aria-pressed={!family}
          className={`${styles.chip} ${!family ? styles.chipActive : ""}`}
          onClick={() => updateParam("family", "")}
        >
          All
        </button>
        {data.families.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={family === f.name}
            className={`${styles.chip} ${family === f.name ? styles.chipActive : ""}`}
            onClick={() => updateParam("family", f.name)}
          >
            {f.name}
          </button>
        ))}
      </div>

      <p className={styles.count} aria-live="polite">
        Showing {visible.length} of {filtered.length} drinks
      </p>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>No drinks match your filters</p>
          <Button variant="secondary" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {visible.map((cocktail) => (
              <DrinkCard key={cocktail.id} cocktail={cocktail} />
            ))}
          </div>

          {visible.length < filtered.length && (
            <div className={styles.more}>
              <Button
                variant="secondary"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Show more
              </Button>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default LibraryPage;
