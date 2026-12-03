function App() {
  const drinkCount = 222;

  return (
    <main>
      <p className="eyebrow">Your personal cocktail book</p>
      <h1>Find, save and rediscover your best drinks</h1>
      <p>
        Answer a few questions and get a recipe that matches your taste. There
        are {drinkCount} drinks to choose from.
      </p>
    </main>
  );
}

export default App;
