import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import "./Auth.css";

const Register = () => {
  const { register } = useAuth();
  const { fetchCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    setError("");
    try {
      await register(form.name, form.email, form.password);
      await fetchCart();
      toast.success("Account created! Welcome to FolioBooks 🎉");
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page page">
      <div className="auth-container">
        <div className="auth-visual">
          <div className="auth-visual-content">
            <span className="auth-logo">📚</span>
            <h2>Join FolioBooks Today</h2>
            <p>Thousands of books, one account</p>
            <div className="auth-perks">
              <div className="perk-item">✅ Free account, forever</div>
              <div className="perk-item">🛒 Cart saved to your account</div>
              <div className="perk-item">📦 Fast shipping on all orders</div>
              <div className="perk-item">↩️ 30-day return guarantee</div>
            </div>
          </div>
        </div>

        <div className="auth-form-col">
          <div className="auth-form-box">
            <h1>Create Account</h1>
            <p className="auth-sub">Already have an account? <Link to="/login">Sign in</Link></p>

            {error && <div className="auth-error">⚠️ {error}</div>}

            <div className="auth-demo" style={{ marginBottom: "16px" }}>
              <p className="auth-demo-note">✨ Accounts are stored locally in your browser — no server signup required!</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" name="confirm" value={form.confirm} onChange={handleChange} placeholder="Repeat password" required />
              </div>
              <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                {loading ? "Creating account..." : "Create Account →"}
              </button>
            </form>

            <p className="auth-terms">By creating an account, you agree to our <span>Terms of Service</span> and <span>Privacy Policy</span>.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
