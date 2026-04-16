import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout, isLoggedIn } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal("");
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">📚</span>
          <span className="logo-text">
            <span className="logo-main">Folio</span>
            <span className="logo-sub">Books</span>
          </span>
        </Link>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search books, authors..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>

        {/* Nav Links */}
        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" className={isActive("/") ? "active" : ""} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/books" className={isActive("/books") ? "active" : ""} onClick={() => setMenuOpen(false)}>Browse</Link>

          {isLoggedIn ? (
            <>
              <Link to="/cart" className={`cart-link ${isActive("/cart") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
                🛒 Cart
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <div className="user-menu">
                <img src={user.avatar} alt={user.name} className="user-avatar" />
                <span className="user-name">{user.name.split(" ")[0]}</span>
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                  </div>
                  <button onClick={() => { logout(); setMenuOpen(false); navigate("/"); }}>
                    🚪 Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-outline" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn-filled" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
