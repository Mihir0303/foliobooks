import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { booksAPI } from "../utils/api";
import BookCard from "../components/BookCard";
import "./Books.css";

const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "rating", label: "Top Rated" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "newest", label: "Newest First" },
];

const Books = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category") || "All";
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "";
  const page = parseInt(searchParams.get("page") || "1");

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await booksAPI.getAll({ category: category === "All" ? undefined : category, search, sort, page, limit: 12 });
      setBooks(res.data.books);
      setTotal(res.data.total);
      setCategories(res.data.categories);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [category, search, sort, page]);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const setParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val && val !== "All") next.set(key, val); else next.delete(key);
    next.delete("page");
    setSearchParams(next);
  };

  return (
    <div className="books-page page">
      <div className="container">
        {/* Header */}
        <div className="books-header">
          <div>
            <h1 className="section-title">Browse Books</h1>
            <p className="section-subtitle">
              {search ? `Results for "${search}" — ` : ""}{total} book{total !== 1 ? "s" : ""} found
            </p>
          </div>
          <div className="sort-control">
            <label>Sort by:</label>
            <select value={sort} onChange={(e) => setParam("sort", e.target.value)}>
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="books-layout">
          {/* Sidebar filters */}
          <aside className="books-sidebar">
            <h3>Categories</h3>
            <ul className="cat-list">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={`cat-btn ${(category === cat || (cat === "All" && !searchParams.get("category"))) ? "active" : ""}`}
                    onClick={() => setParam("category", cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Books Grid */}
          <div className="books-main">
            {loading ? (
              <div className="spinner" />
            ) : books.length === 0 ? (
              <div className="empty-state">
                <span>📚</span>
                <h3>No books found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="books-grid-main">
                {books.map((book) => <BookCard key={book.id} book={book} />)}
              </div>
            )}

            {/* Pagination */}
            {total > 12 && (
              <div className="pagination">
                <button disabled={page === 1} onClick={() => setParam("page", page - 1)}>← Prev</button>
                <span>Page {page} of {Math.ceil(total / 12)}</span>
                <button disabled={page >= Math.ceil(total / 12)} onClick={() => { const next = new URLSearchParams(searchParams); next.set("page", page + 1); setSearchParams(next); }}>Next →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Books;
