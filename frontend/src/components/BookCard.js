import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./BookCard.css";

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    setAdding(true);
    await addToCart(book.id);
    setAdding(false);
  };

  const discount = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  const badgeColor = () => {
    if (!book.badge) return "";
    const map = { Bestseller: "badge-amber", "Top Rated": "badge-amber", "Staff Pick": "badge-sage", Classic: "badge-brown", "Must Read": "badge-brown", New: "badge-sage", Popular: "badge-amber", "Award Winner": "badge-sage" };
    return map[book.badge] || "badge-brown";
  };

  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div className="book-cover-wrap">
        <img src={book.cover} alt={book.title} className="book-cover" loading="lazy" onError={(e) => { e.target.src = `https://via.placeholder.com/200x300/e8d5b7/5c4a2a?text=${encodeURIComponent(book.title.substring(0,10))}`; }} />
        {book.badge && <span className={`badge book-badge ${badgeColor()}`}>{book.badge}</span>}
        {discount > 0 && <span className="discount-tag">-{discount}%</span>}
        <div className="book-overlay">
          <button className={`add-cart-btn ${adding ? "adding" : ""}`} onClick={handleAddToCart} disabled={adding}>
            {adding ? "Adding..." : "🛒 Add to Cart"}
          </button>
        </div>
      </div>
      <div className="book-info">
        <p className="book-category">{book.category}</p>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <div className="book-rating">
          <span className="stars">{"★".repeat(Math.floor(book.rating))}{"☆".repeat(5 - Math.floor(book.rating))}</span>
          <span className="rating-val">{book.rating}</span>
          <span className="reviews">({book.reviews.toLocaleString()})</span>
        </div>
        <div className="book-price">
          <span className="price-current">${book.price.toFixed(2)}</span>
          {book.originalPrice > book.price && <span className="price-original">${book.originalPrice.toFixed(2)}</span>}
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
