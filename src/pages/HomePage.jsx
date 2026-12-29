import Button from "../components/Button";
import GlassIcon from "../components/GlassIcon";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <main className={styles.hero}>
      <div className={styles.text}>
        <p className="eyebrow">Your personal cocktail book</p>
        <h1 className={styles.title}>
          Find, save and rediscover your best drinks
        </h1>
        <p className={styles.lead}>
          Answer a few questions, and get a detailed guide to a drink that
          matches your taste.
        </p>
        <div className={styles.actions}>
          <Button href="/quiz">Start the quiz</Button>
          <Button href="/library" variant="secondary">
            See the library
          </Button>
        </div>
      </div>

      <div className={styles.glasses}>
        <GlassIcon shape="highball" />
        <GlassIcon shape="martini" color="var(--color-plum)" />
        <GlassIcon shape="rocks" color="var(--color-blue)" />
        <GlassIcon shape="flute" color="var(--color-green)" size={64} />
      </div>
    </main>
  );
}

export default HomePage;
