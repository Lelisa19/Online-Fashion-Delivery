import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext.jsx';
import './Navbar.css';

const Navbar = () => {
  const { cartItems } = useCart();
  
  return (
    <nav className="navbar">
      <div className="nav-container">
        
        {/* Logo with image */}
        <div className="nav-logo">
          <Link to="/">
            <div className="logo-container">
              <img 
                src="/images/lalisa.jpg"
                alt="Laloo Online Logo" 
                className="logo-image"
              />
              <h1>Laloo Online Fashion Delivery</h1>
            </div>
          </Link>
        </div>
        
        {/* Rest of your code remains the same... */}
        
        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          
          {/* ✅ FIXED: Added dropdown wrapper div */}
          <div className="dropdown">
            <span className="nav-link">Categories </span>
            <div className="dropdown-content">
              <Link to="/category/men">Men's Fashion</Link>
              <Link to="/category/women">Women's Fashion</Link>
              <Link to="/category/electronics">Electronics</Link>
              <Link to="/category/home">Home & Living</Link>
              <Link to="/category/beauty">Beauty & Care</Link>
              <Link to="/category/shoes">Shoes</Link>
              <Link to="/category/accessories">Accessories</Link>
              <Link to="/category/sports">Sports</Link>
            </div>
          </div>
          
          <Link to="/new" className="nav-link">New Arrivals</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>
        
        {/* User Actions */}
        <div className="nav-actions">
          <Link to="/account" className="nav-icon">
            <span>👤</span>
            <span className="icon-text">Account</span>
          </Link>
          
          <Link to="/cart" className="nav-icon cart-icon">
            <span>🛒</span>
            <span className="cart-count">{cartItems.length}</span>
            <span className="icon-text">Cart</span>
          </Link>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;