const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/auth");
const books = require("../data/books");

const getCartResponse = (cart) => {
  const items = cart ? cart.items : [];
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { items, total: parseFloat(total.toFixed(2)), count: items.length };
};

// GET /api/cart
router.get("/", authMiddleware, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.userId });
    res.json(getCartResponse(cart));
  } catch (err) {
    console.error("Get cart error:", err);
    res.status(500).json({ message: "Failed to fetch cart" });
  }
});

// POST /api/cart/add
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;
    const book = books.find((b) => b.id === bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    let cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart) cart = new Cart({ userId: req.user.userId, items: [] });

    const existingIdx = cart.items.findIndex((i) => i.bookId === bookId);
    if (existingIdx >= 0) {
      cart.items[existingIdx].quantity += parseInt(quantity);
    } else {
      cart.items.push({
        bookId,
        title: book.title,
        author: book.author,
        price: book.price,
        cover: book.cover,
        quantity: parseInt(quantity),
        addedAt: new Date(),
      });
    }

    await cart.save();
    res.json({ message: "Added to cart", ...getCartResponse(cart) });
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ message: "Failed to add to cart" });
  }
});

// PUT /api/cart/update
router.put("/update", authMiddleware, async (req, res) => {
  try {
    const { bookId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.bookId !== bookId);
    } else {
      const idx = cart.items.findIndex((i) => i.bookId === bookId);
      if (idx >= 0) cart.items[idx].quantity = parseInt(quantity);
    }

    await cart.save();
    res.json(getCartResponse(cart));
  } catch (err) {
    console.error("Update cart error:", err);
    res.status(500).json({ message: "Failed to update cart" });
  }
});

// DELETE /api/cart/remove/:bookId
router.delete("/remove/:bookId", authMiddleware, async (req, res) => {
  try {
    const { bookId } = req.params;
    let cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.bookId !== bookId);
    await cart.save();
    res.json({ message: "Item removed", ...getCartResponse(cart) });
  } catch (err) {
    console.error("Remove cart error:", err);
    res.status(500).json({ message: "Failed to remove item" });
  }
});

// DELETE /api/cart/clear
router.delete("/clear", authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.userId });
    if (cart) { cart.items = []; await cart.save(); }
    res.json({ message: "Cart cleared", items: [], total: 0, count: 0 });
  } catch (err) {
    console.error("Clear cart error:", err);
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

// POST /api/cart/checkout
router.post("/checkout", authMiddleware, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.userId });
    const items = cart ? cart.items : [];
    if (items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    const orderId = `ORD-${Date.now()}`;
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    // Clear cart after order
    cart.items = [];
    await cart.save();

    res.json({
      message: "Order placed successfully!",
      orderId,
      total: parseFloat(total.toFixed(2)),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

module.exports = router;
