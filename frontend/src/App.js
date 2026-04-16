import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./index.css";

const App = () => (
  <Router>
    <AuthProvider>
      <CartProvider>
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/books" element={<Books />} />
              <Route path="/books/:id" element={<BookDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={
                <div style={{ textAlign: "center", padding: "100px 20px" }}>
                  <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", color: "#2c1810" }}>404</h1>
                  <p style={{ color: "#9a8470", marginTop: 8 }}>Page not found</p>
                  <a href="/" style={{ color: "#8b6f47", display: "inline-block", marginTop: 20, fontWeight: 700 }}>← Go Home</a>
                </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="bottom-right" toastOptions={{ style: { fontFamily: "'Lato', sans-serif", fontSize: "0.9rem" }, success: { style: { background: "#2c1810", color: "#fff" } } }} />
      </CartProvider>
    </AuthProvider>
  </Router>
);

export default App;
