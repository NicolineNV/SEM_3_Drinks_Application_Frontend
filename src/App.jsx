import Header from "./components/Header";
import RecipePage from "./pages/RecipePage";
import { sampleCocktail } from "./data/sampleCocktail";

function App() {
  return (
    <>
      <Header />
      <RecipePage cocktail={sampleCocktail} />
    </>
  );
}

export default App;
