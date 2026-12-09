import styles from "./IngredientList.module.css";

function IngredientList({ ingredients }) {
  return (
    <ul className={styles.list}>
      {ingredients.map((name) => (
        <li key={name} className={styles.item}>
          {name}
        </li>
      ))}
    </ul>
  );
}

export default IngredientList;
