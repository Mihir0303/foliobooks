const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  bookId: { type: String, required: true },
  title: String,
  author: String,
  price: Number,
  cover: String,
  quantity: { type: Number, default: 1, min: 1 },
  addedAt: { type: Date, default: Date.now },
}, { _id: false });

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  items: [cartItemSchema],
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);
