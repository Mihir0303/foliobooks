import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import "./Auth.css";

const Login = () => {
  const { login } = useAuth();
  const { fetchCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
      await fetchCart();
      toast.success("Welcome back!");
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally { setLoading(false); }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await login("demo@foliobooks.com", "demo123");
      await fetchCart();
      toast.success("Welcome! You're using the demo account 👋");
      navigate("/");
    } catch (err) {
      setError("Demo login failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page page">
      <div className="auth-container">
        <div className="auth-visual">
          <div className="auth-visual-content">
            <span className="auth-logo">📚</span>
            <h2>Welcome back to FolioBooks</h2>
            <p>Your next great read is waiting for you</p>
            <div className="auth-quote">
              <em>"A reader lives a thousand lives before he dies."</em>
              <span>— George R.R. Martin</span>
            </div>
          </div>
        </div>

        <div className="auth-form-col">
          <div className="auth-form-box">
            <h1>Sign In</h1>
            <p className="auth-sub">New to FolioBooks? <Link to="/register">Create an account</Link></p>

            {error && <div className="auth-error">⚠️ {error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required autoComplete="email" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Your password" required autoComplete="current-password" />
              </div>
              <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign In →"}
              </button>
            </form>

            <div className="auth-divider"><span>or</span></div>

            <button className="btn-demo" onClick={handleDemoLogin} disabled={loading}>
              🚀 Try Demo Account
            </button>

            <div className="auth-demo">
              <p>Demo credentials: <code>demo@foliobooks.com</code> / <code>demo123</code></p>
              <p className="auth-demo-note">✨ Auth is local — accounts are saved in your browser. No server needed to sign in!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
