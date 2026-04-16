import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner container">
      <div className="footer-brand">
        <div className="footer-logo">📚 <span>FolioBooks</span></div>
        <p>Your curated destination for great reads. Discover worlds between pages.</p>
      </div>
      <div className="footer-links">
        <div className="footer-col">
          <h4>Browse</h4>
          <Link to="/books?category=Fiction">Fiction</Link>
          <Link to="/books?category=Non-Fiction">Non-Fiction</Link>
          <Link to="/books?category=Science Fiction">Sci-Fi</Link>
          <Link to="/books?category=Self-Help">Self-Help</Link>
        </div>
        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/cart">My Cart</Link>
        </div>
        <div className="footer-col">
          <h4>Info</h4>
          <span>About Us</span>
          <span>Contact</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </div>
    <div className="footer-bottom container">
      <p>© 2025 FolioBooks. All rights reserved. Built with ❤️ for book lovers.</p>
      <p>Powered by AWS · React · Node.js</p>
    </div>
  </footer>
);

export default Footer;
