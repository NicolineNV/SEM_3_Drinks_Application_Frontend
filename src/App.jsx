import Button from "./components/Button";
import Header from "./components/Header";

function App() {
  const drinkCount = 222;

  return (
    <>
      <Header />
      <main>
        <p className="eyebrow">Your personal cocktail book</p>
        <h1>Find, save and rediscover your best drinks</h1>
        <p>
          Answer a few questions and get a recipe that matches your taste. There
          are {drinkCount} drinks to choose from.
        </p>
        <Button href="/quiz">Start the quiz</Button>
        <Button variant="secondary" onClick={() => console.log("Clicked!")}>
          See the library
        </Button>
      </main>
    </>
  );
}

export default App;
