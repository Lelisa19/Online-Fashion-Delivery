import React, { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import './HeroSection.css';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems } = useCart();
  
  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add search functionality later
  };

  return (
    <div className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Fast Fashion Delivery
            <span className="highlight"> Within 24 Hours</span>
          </h1>
          <p className="hero-subtitle">
            Be the first to shop our latest designs | Exclusive preview of new collections
          </p>
          
         
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-number">24h</span>
              <span className="stat-label">Delivery</span>
            </div>
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
          </div>
        </div>
        
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop" 
            alt="Fashion Collection" 
            className="hero-image"
          />
          <div className="image-badge">
            <span className="badge-text">
  On Sale
</span>
            <span className="badge-discount">-20%</span>
            
          </div>
        </div>
      </div>
      
      <div className="hero-features">
        <div className="feature">
          <span className="feature-icon">🚚</span>
          <div>
            <h4>Free Delivery</h4>
            <p>On orders over $50</p>
          </div>
        </div>
        <div className="feature">
          <span className="feature-icon">↩️</span>
          <div>
            <h4>Easy Returns</h4>
            <p>30 day return policy</p>
          </div>
        </div>
        <div className="feature">
          <span className="feature-icon">🔒</span>
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure</p>
          </div>
        </div>
        <div className="feature">
          <span className="feature-icon">⭐</span>
          <div>
            <h4>Quality Guarantee</h4>
            <p>Premium products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;