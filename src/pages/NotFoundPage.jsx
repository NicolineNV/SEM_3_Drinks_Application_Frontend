import Button from "../components/Button";

function NotFoundPage() {
  return (
    <main style={{ padding: "96px 40px", textAlign: "center" }}>
      <p className="eyebrow">404</p>
      <h1>This page doesn't exist</h1>
      <p>Maybe the drink menu changed?</p>
      <Button href="/">Back to the home page</Button>
    </main>
  );
}

export default NotFoundPage;
