import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { booksAPI } from "../utils/api";
import { useCart } from "../context/CartContext";
import BookCard from "../components/BookCard";
import "./BookDetail.css";

const BookDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      setLoading(true);
      try {
        const res = await booksAPI.getById(id);
        setBook(res.data.book);
        setRelated(res.data.related);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  const handleAdd = async () => {
    setAdding(true);
    await addToCart(book.id, qty);
    setAdding(false);
  };

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;
  if (!book) return <div className="page container"><h2>Book not found</h2></div>;

  const discount = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  return (
    <div className="book-detail page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/books">Books</Link> / <Link to={`/books?category=${book.category}`}>{book.category}</Link> / <span>{book.title}</span>
        </nav>

        {/* Main Detail */}
        <div className="detail-main">
          <div className="detail-cover-col">
            <div className="detail-cover-wrap">
              <img src={book.cover} alt={book.title} className="detail-cover"
                onError={(e) => { e.target.src = `https://via.placeholder.com/300x450/e8d5b7/5c4a2a?text=${encodeURIComponent(book.title.substring(0, 10))}`; }} />
              {book.badge && <span className="badge badge-amber detail-badge">{book.badge}</span>}
            </div>
          </div>

          <div className="detail-info">
            <span className="detail-category">{book.category}</span>
            <h1 className="detail-title">{book.title}</h1>
            <p className="detail-author">by <strong>{book.author}</strong></p>

            <div className="detail-rating">
              <span className="stars">{"★".repeat(Math.floor(book.rating))}{"☆".repeat(5 - Math.floor(book.rating))}</span>
              <span className="rating-val">{book.rating}</span>
              <span className="reviews">({book.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="price-big">${book.price.toFixed(2)}</span>
              {book.originalPrice > book.price && (
                <>
                  <span className="price-was">${book.originalPrice.toFixed(2)}</span>
                  <span className="price-save">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="detail-desc">{book.description}</p>

            <div className="detail-meta">
              <div className="meta-item"><span>Pages</span><strong>{book.pages}</strong></div>
              <div className="meta-item"><span>Publisher</span><strong>{book.publisher}</strong></div>
              <div className="meta-item"><span>Year</span><strong>{book.year}</strong></div>
            </div>

            <div className="detail-actions">
              <div className="qty-control">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button className="btn-primary detail-add-btn" onClick={handleAdd} disabled={adding}>
                {adding ? "Adding..." : "🛒 Add to Cart"}
              </button>
            </div>

            <div className="detail-perks">
              <div className="perk">✅ Free shipping on orders over $35</div>
              <div className="perk">↩️ 30-day hassle-free returns</div>
              <div className="perk">🔒 Secure checkout powered by AWS</div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {related.length > 0 && (
          <div className="related-section">
            <h2 className="section-title">You May Also Like</h2>
            <p className="section-subtitle">More in {book.category}</p>
            <div className="related-grid">
              {related.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetail;
