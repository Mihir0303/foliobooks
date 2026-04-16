import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { cartAPI } from "../utils/api";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isLoggedIn } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isLoggedIn) { setCartItems([]); setCartTotal(0); setCartCount(0); return; }
    try {
      setLoading(true);
      const res = await cartAPI.get();
      setCartItems(res.data.items || []);
      setCartTotal(res.data.total || 0);
      setCartCount(res.data.count || 0);
    } catch (err) {
      console.error("Fetch cart error:", err);
    } finally { setLoading(false); }
  }, [isLoggedIn]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (bookId, quantity = 1) => {
    if (!isLoggedIn) { toast.error("Please login to add items to cart"); return false; }
    try {
      const res = await cartAPI.add(bookId, quantity);
      setCartItems(res.data.items);
      setCartTotal(res.data.total);
      setCartCount(res.data.count);
      toast.success("Added to cart!");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to cart");
      return false;
    }
  };

  const updateQuantity = async (bookId, quantity) => {
    try {
      const res = await cartAPI.update(bookId, quantity);
      setCartItems(res.data.items);
      setCartTotal(res.data.total);
      setCartCount(res.data.count);
    } catch (err) {
      toast.error("Failed to update cart");
    }
  };

  const removeFromCart = async (bookId) => {
    try {
      const res = await cartAPI.remove(bookId);
      setCartItems(res.data.items);
      setCartTotal(res.data.total);
      setCartCount(res.data.count);
      toast.success("Item removed from cart");
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  const checkout = async () => {
    try {
      const res = await cartAPI.checkout();
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Checkout failed");
      throw err;
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, cartTotal, cartCount, loading, addToCart, updateQuantity, removeFromCart, checkout, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
