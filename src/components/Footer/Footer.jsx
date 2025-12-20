import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        <div className="footer-section">
          <h3>🛍️ Laloo Online</h3>
          <p>Your one-stop shop for fashion and lifestyle products. Fast delivery, great prices.</p>
          <div className="social-icons">
            <a href="/">📘</a>
            <a href="/">🐦</a>
            <a href="/">📸</a>
            <a href="/">▶️</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>SHOP</h4>
          <Link to="/category/men">Men's Fashion</Link>
          <Link to="/category/women">Women's Fashion</Link>
          <Link to="/category/electronics">Electronics</Link>
          <Link to="/category/home">Home & Living</Link>
          <Link to="/category/beauty">Beauty & Care</Link>
        </div>
        
        <div className="footer-section">
          <h4>HELP</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/shipping">Shipping Policy</Link>
          <Link to="/returns">Returns & Refunds</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
        
        <div className="footer-section">
          <h4>CONTACT</h4>
          <p>📧 support@laloo.com</p>
          <p>📞 +1 (555) 123-4567</p>
          <p>📍 123 Fashion Street, Style City</p>
          <div className="newsletter">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
        
      </div>
      
      <div className="footer-bottom">
        <p>© 2024 Laloo Online. All rights reserved.</p>
        <div className="payment-methods">
          <span>💳</span>
          <span>📱</span>
          <span>🏦</span>
          <span>💰</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;