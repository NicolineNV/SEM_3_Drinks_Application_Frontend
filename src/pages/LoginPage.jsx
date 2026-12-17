import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { login } from "../api/apiFacade";
import Button from "../components/Button";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import styles from "./AuthForm.module.css";

function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const location = useLocation();
  const redirectTo = location.state?.form?.pathname ?? "/";

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Enter your username.";
    if (!form.password) newErrors.password = "Enter your password.";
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
      const data = await login(form.username.trim(), form.password);
      loginUser(data);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(
        err.status === 401
          ? "Wrong username or password."
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className="eyebrow">Welcome back</p>
        <h1 className={styles.title}>Log in</h1>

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
            id="password"
            name="password"
            type="password"
            label="Password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          {serverError && (
            <p role="alert" className={styles.serverError}>
              {serverError}
            </p>
          )}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in" : "Log in"}
          </Button>
        </form>

        <p className={styles.switch}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
