import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { register } from "../api/apiFacade";
import Button from "../components/Button";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import styles from "./AuthForm.module.css";

const MIN_USERNAME_LENGTH = 3;
const MAX_USERNAME_LENGTH = 25;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;

function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    const username = form.username.trim();

    if (!username) {
      newErrors.username = "Choose a username.";
    } else if (username.length < MIN_USERNAME_LENGTH) {
      newErrors.username = `Use at least ${MIN_USERNAME_LENGTH} characters.`;
    } else if (username.length > MAX_USERNAME_LENGTH) {
      newErrors.username = `Use at most ${MAX_USERNAME_LENGTH} characters.`;
    }

    if (!EMAIL_PATTERN.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (form.password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (form.password.length > MAX_PASSWORD_LENGTH) {
      newErrors.password = `Use at most ${MAX_PASSWORD_LENGTH} characters.`;
    }

    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "The passwords don't match.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    setServerError(null);
    try {
      const data = await register(
        form.username.trim(),
        form.email.trim(),
        form.password,
      );
      if (data?.token) {
        loginUser(data);
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (err) {
      if (err.status === 409 || err.status === 400) {
        setServerError(
          err.message.startsWidth("HTTP")
            ? "That username or email is already in use."
            : err.message,
        );
      } else {
        setServerError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className="eyebrow">Join the drinks club</p>
        <h1 className={styles.title}>Create an account</h1>

        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          <TextField
            id="username"
            name="username"
            label="Username"
            autoComplete="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
          />
          <TextField
            id="email"
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <TextField
            id="password"
            name="password"
            type="password"
            label="Password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <TextField
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            label="Repeat password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          {serverError && (
            <p role="alert" className={styles.serverError}>
              {serverError}
            </p>
          )}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className={styles.switch}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
