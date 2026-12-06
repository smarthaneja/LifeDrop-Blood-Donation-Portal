import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Login() {
  const { login: onLogin } = useApp(); // useContext
  // Controlled form: React state holds what the user typed.
  const [formData, setFormData] = useState({ email: localStorage.getItem("rememberedEmail") || "", password: "", remember: !!localStorage.getItem("rememberedEmail") });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    // Copy the old data, then replace only the changed field.
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };
  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    if (!/\S+@\S+\.\S+/.test(formData.email) || formData.password.length < 4) {
      setError("Enter a valid email and a password of at least 4 characters.");
      return;
    }
    // Remember me: keep the email for next time (demo only, never store passwords).
    if (formData.remember) localStorage.setItem("rememberedEmail", formData.email);
    else localStorage.removeItem("rememberedEmail");
    onLogin(); // Demo only: stores login state in localStorage.
    navigate("/dashboard");
  };

  const handleForgot = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(formData.email)) { setInfo(""); setError("Enter your email above first, then click Forgot password."); return; }
    setError("");
    setInfo("A password reset link has been sent to " + formData.email + " (demo only).");
  };

  return (
    <section className="auth container">
      <div className="auth-visual">
        <div className="blood-drop small-drop" aria-hidden="true"></div>
        <h2>Every donation writes a second chance.</h2>
        <p>12,480+ donors · 8,920+ lives supported</p>
      </div>
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <h1>Welcome Back</h1>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={formData.password} onChange={handleChange} />
        <div className="row-between">
          <label className="check"><input type="checkbox" name="remember" checked={formData.remember} onChange={handleChange} /> Remember me</label>
          <a href="#forgot" onClick={handleForgot}>Forgot password?</a>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {info && <p className="success" role="status">{info}</p>}
        <Button type="submit">Login</Button>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
        <p className="notice small">Prototype only: no real authentication. Any valid-looking email works.</p>
      </form>
    </section>
  );
}
