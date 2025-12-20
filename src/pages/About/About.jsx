// src/pages/About/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Laloo Online</h1>
          <p className="about-subtitle">Your trusted shopping destination since 2024</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10,000+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Brands</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <section className="about-section">
        <div className="about-section-content">
          <h2>Our Story</h2>
          <div className="story-grid">
            <div className="story-text">
              <p>
                Laloo Online started with a simple idea: make online shopping 
                easy, reliable, and enjoyable for everyone. Founded in 2024, 
                we've grown from a small startup to one of the most trusted 
                e-commerce platforms in the region.
              </p>
              <p>
                We curate the best products across categories, partnering with 
                trusted brands to bring you quality, value, and style in every 
                purchase.
              </p>
              <Link to="/new" className="cta-button">
                👉 Shop New Arrivals
              </Link>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <span>🏪</span>
                <p>Our First Store</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mission-section">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p className="mission-text">
            To provide an exceptional shopping experience with high-quality products, 
            competitive prices, and outstanding customer service that makes 
            online shopping simple and delightful.
          </p>
          <div className="mission-values">
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Quality First</h3>
              <p>Every product is carefully selected for quality and durability</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💝</div>
              <h3>Customer Love</h3>
              <p>Your satisfaction is our top priority</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>Constantly improving your shopping experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="about-section">
        <div className="about-section-content">
          <h2>What We Offer</h2>
          <p className="section-description">
            Browse through our wide range of categories
          </p>
          <div className="categories-highlight">
            <Link to="/category/men" className="highlight-card">
              <span className="highlight-icon">👔</span>
              <div className="highlight-content">
                <h3>Men's Fashion</h3>
                <p>Trendy clothing & accessories</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
            
            <Link to="/category/women" className="highlight-card">
              <span className="highlight-icon">👗</span>
              <div className="highlight-content">
                <h3>Women's Fashion</h3>
                <p>Latest styles & collections</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
            
            <Link to="/category/electronics" className="highlight-card">
              <span className="highlight-icon">📱</span>
              <div className="highlight-content">
                <h3>Electronics</h3>
                <p>Gadgets & tech devices</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
            
            <Link to="/category/home" className="highlight-card">
              <span className="highlight-icon">🏠</span>
              <div className="highlight-content">
                <h3>Home & Living</h3>
                <p>Furniture & decor items</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
            
            <Link to="/category/beauty" className="highlight-card">
              <span className="highlight-icon">💄</span>
              <div className="highlight-content">
                <h3>Beauty & Care</h3>
                <p>Skincare & makeup</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
            
            <Link to="/category/shoes" className="highlight-card">
              <span className="highlight-icon">👟</span>
              <div className="highlight-content">
                <h3>Shoes</h3>
                <p>Footwear for all occasions</p>
                <span className="highlight-link">Shop Now →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="features-content">
          <h2>Why Choose Laloo Online?</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-box-icon">🚚</div>
              <h3>Free & Fast Delivery</h3>
              <p>Free shipping on orders above $50 with 2-3 day delivery</p>
            </div>
            <div className="feature-box">
              <div className="feature-box-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy with no questions asked</p>
            </div>
            <div className="feature-box">
              <div className="feature-box-icon">🔒</div>
              <h3>Secure Shopping</h3>
              <p>100% secure payment with encrypted transactions</p>
            </div>
            <div className="feature-box">
              <div className="feature-box-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer service and support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Start Shopping Today!</h2>
          <p>Join thousands of satisfied customers shopping at Laloo Online</p>
          <div className="cta-buttons">
            <Link to="/new" className="cta-button-primary">
              Explore New Arrivals
            </Link>
            <Link to="/" className="cta-button-secondary">
              Visit Homepage
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;