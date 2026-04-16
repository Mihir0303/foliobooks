const express = require("express");
const router = express.Router();
const books = require("../data/books");

// GET /api/books - Get all books with optional filtering
router.get("/", (req, res) => {
  let result = [...books];
  const { category, search, sort, page = 1, limit = 12 } = req.query;

  if (category && category !== "All") {
    result = result.filter((b) => b.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );
  }

  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  else if (sort === "newest") result.sort((a, b) => b.year - a.year);

  const total = result.length;
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + parseInt(limit));

  const categories = ["All", ...new Set(books.map((b) => b.category))];

  res.json({ books: paginated, total, categories, page: parseInt(page), totalPages: Math.ceil(total / limit) });
});

// GET /api/books/featured - Get featured/top rated books
router.get("/featured", (req, res) => {
  const featured = books.filter((b) => b.badge).slice(0, 6);
  res.json(featured);
});

// GET /api/books/:id - Get single book
router.get("/:id", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  // Related books - same category
  const related = books.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 4);
  res.json({ book, related });
});

module.exports = router;
