import Header from "./components/Header";
import { sampleCocktail } from "./data/sampleCocktail";
import ResultPage from "./pages/ResultPage";

function App() {
  return (
    <>
      <Header />
      <ResultPage cocktail={sampleCocktail} />
    </>
  );
}

export default App;
