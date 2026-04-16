import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { booksAPI } from "../utils/api";
import BookCard from "../components/BookCard";
import "./Home.css";

const CATEGORIES = [
  { label: "Fiction", icon: "📖", color: "#f5ede0" },
  { label: "Science Fiction", icon: "🚀", color: "#e8f0f5" },
  { label: "Self-Help", icon: "🌱", color: "#e8f5e9" },
  { label: "Non-Fiction", icon: "🌍", color: "#fef9e7" },
  { label: "Finance", icon: "💰", color: "#f5e6d3" },
  { label: "Business", icon: "💼", color: "#ede8f5" },
  { label: "Memoir", icon: "📝", color: "#fce4ec" },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [featRes, allRes] = await Promise.all([
          booksAPI.getFeatured(),
          booksAPI.getAll({ sort: "rating", limit: 4 }),
        ]);
        setFeatured(featRes.data);
        setTopRated(allRes.data.books);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content container">
          <div className="hero-text">
            <span className="hero-tag">✨ New arrivals every week</span>
            <h1 className="hero-title">
              Discover Your Next<br />
              <em>Favourite Story</em>
            </h1>
            <p className="hero-desc">
              Explore thousands of books across every genre. From timeless classics to modern bestsellers — your next great read is waiting.
            </p>
            <div className="hero-actions">
              <Link to="/books" className="btn-primary">Browse All Books</Link>
              <Link to="/books?sort=rating" className="btn-secondary">Top Rated →</Link>
            </div>
            <div className="hero-stats">
              <div className="stat"><strong>10,000+</strong><span>Books</span></div>
              <div className="stat-divider" />
              <div className="stat"><strong>50+</strong><span>Genres</span></div>
              <div className="stat-divider" />
              <div className="stat"><strong>Free</strong><span>Returns</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="book-stack">
              <div className="book-spine sp1" />
              <div className="book-spine sp2" />
              <div className="book-spine sp3" />
              <div className="book-spine sp4" />
              <div className="book-spine sp5" />
            </div>
            <div className="hero-badge">
              <span className="hb-icon">⭐</span>
              <div>
                <strong>4.8 / 5</strong>
                <small>Avg. rating</small>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0,60 C360,0 1080,60 1440,0 L1440,60 Z" fill="#faf7f2"/></svg>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Find your favourite genre and dive in</p>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button key={cat.label} className="category-chip" style={{ background: cat.color }} onClick={() => navigate(`/books?category=${encodeURIComponent(cat.label)}`)}>
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-label">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Books */}
      <section className="books-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Books</h2>
            <p className="section-subtitle">Hand-picked by our editorial team</p>
          </div>
          <Link to="/books" className="view-all">View All →</Link>
        </div>
        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="books-grid">
            {featured.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        )}
      </section>

      {/* Top Rated */}
      <section className="top-rated-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Top Rated</h2>
              <p className="section-subtitle">Loved by our community</p>
            </div>
            <Link to="/books?sort=rating" className="view-all">View All →</Link>
          </div>
          {!loading && (
            <div className="books-grid books-grid-4">
              {topRated.map((book) => <BookCard key={book.id} book={book} />)}
            </div>
          )}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner container">
        <div className="promo-content">
          <div>
            <h2>New Member Offer</h2>
            <p>Sign up today and get 20% off your first order. No code needed.</p>
          </div>
          <Link to="/register" className="btn-amber">Create Free Account</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
