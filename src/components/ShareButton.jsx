import { useEffect, useState } from "react";
import Button from "./Button";
import styles from "./ShareButton.module.css";

function ShareButton({ title, path }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!status) return;

    const timer = setTimeout(() => setStatus(null), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleShare() {
    const url = `${window.location.origin}${path}`;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (err) {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.wrapper}>
      <Button variant="secondary" onClick={handleShare}>
        Share drink
      </Button>
      <p className={styles.status} role="status">
        {status === "copied" && "Link copied to clipboard"}
        {status === "error" && "Could not share the link"}
      </p>
    </div>
  );
}

export default ShareButton;
