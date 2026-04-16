import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import "./Cart.css";

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, checkout, loading } = useCart();
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  if (!isLoggedIn) {
    return (
      <div className="cart-gate page container">
        <div className="gate-box">
          <span>🔐</span>
          <h2>Please Login to View Your Cart</h2>
          <p>Create an account or login to start shopping</p>
          <div className="gate-actions">
            <Link to="/login" className="btn-primary">Login</Link>
            <Link to="/register" className="btn-secondary">Create Account</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const result = await checkout();
      setOrderSuccess(result);
      toast.success("🎉 Order placed successfully!");
    } catch (e) {
      console.error(e);
    } finally {
      setCheckingOut(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="order-success page container">
        <div className="success-box">
          <div className="success-icon">🎉</div>
          <h2>Order Confirmed!</h2>
          <p className="order-id">Order ID: <strong>{orderSuccess.orderId}</strong></p>
          <p>Thank you, {user.name}! Your books will arrive soon.</p>
          <div className="success-details">
            <div><span>Total Paid</span><strong>${orderSuccess.total?.toFixed(2)}</strong></div>
            <div><span>Est. Delivery</span><strong>{new Date(orderSuccess.estimatedDelivery).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</strong></div>
          </div>
          <Link to="/books" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart page container">
        <div className="gate-box">
          <span>🛒</span>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any books yet</p>
          <Link to="/books" className="btn-primary">Browse Books</Link>
        </div>
      </div>
    );
  }

  const shipping = cartTotal >= 35 ? 0 : 4.99;
  const grandTotal = cartTotal + shipping;

  return (
    <div className="cart-page page">
      <div className="container">
        <h1 className="section-title">My Cart</h1>
        <p className="section-subtitle">{cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart</p>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.bookId} className="cart-item">
                <Link to={`/books/${item.bookId}`}>
                  <img src={item.cover} alt={item.title} className="cart-item-img"
                    onError={(e) => { e.target.src = `https://via.placeholder.com/80x110/e8d5b7/5c4a2a?text=Book`; }} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/books/${item.bookId}`} className="cart-item-title">{item.title}</Link>
                  <p className="cart-item-author">{item.author}</p>
                  <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item.bookId, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.bookId, item.quantity + 1)}>+</button>
                  </div>
                  <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.bookId)}>✕ Remove</button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-rows">
              <div className="summary-row"><span>Subtotal ({cartItems.length} items)</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span className="free-ship">FREE</span> : `$${shipping.toFixed(2)}`}</span></div>
              {shipping > 0 && <p className="ship-note">Add ${(35 - cartTotal).toFixed(2)} more for free shipping!</p>}
              <div className="summary-divider" />
              <div className="summary-row total-row"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
            </div>
            <button className="btn-primary checkout-btn" onClick={handleCheckout} disabled={checkingOut}>
              {checkingOut ? "Placing Order..." : "Place Order →"}
            </button>
            <Link to="/books" className="continue-shopping">← Continue Shopping</Link>
            <div className="secure-note">🔒 Secured with AWS · SSL Encrypted</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
