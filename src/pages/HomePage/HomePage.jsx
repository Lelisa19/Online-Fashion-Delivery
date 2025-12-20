import React from 'react';
import HeroSection from "../../components/HeroSection/HeroSection";
import CategoryGrid from "../../components/CategoryGrid/CategoryGrid";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import { featuredProducts, newArrivals, trendingProducts } from "../../data/Data";
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      
      {/* Hero Banner */}
      <HeroSection />
      
      {/* Categories */}
      <CategoryGrid />
      
      {/* Flash Sale Section */}
      <section className="flash-sale-section">
        <div className="section-header">
          <div className="header-left">
            <h2 className="section-title">⚡ FLASH SALE</h2>
            <p className="section-subtitle">Limited time offers. Ends in 24:59:32</p>
          </div>
          <a href="/sale" className="view-all">View All →</a>
        </div>
        <ProductGrid products={featuredProducts.slice(0, 4)} />
      </section>
      
      {/* New Arrivals */}
      <section id="new" className="page-section">
        <div className="section-header">
          <h2 className="section-title">✨ NEW ARRIVALS</h2>
          <p className="section-subtitle">Discover the latest fashion trends</p>
          <a href="/new" className="view-all">View All →</a>
        </div>
        <ProductGrid products={newArrivals} />
      </section>
      
      {/* Trending Now */}
      <section className="trending-section">
        <div className="section-header">
          <h2 className="section-title">🔥 TRENDING NOW</h2>
          <p className="section-subtitle">What everyone is buying</p>
          <a href="/trending" className="view-all">View All →</a>
        </div>
        <ProductGrid products={trendingProducts} />
      </section>
      
      {/* Best Sellers */}
      <section className="bestseller-section">
        <div className="section-header">
          <h2 className="section-title">🏆 BEST SELLERS</h2>
          <p className="section-subtitle">Top products of the month</p>
          <a href="/bestsellers" className="view-all">View All →</a>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>
      
      {/* Features Banner */}
      <div className="features-banner">
        <div className="feature-item">
          <div className="feature-icon">🚚</div>
          <h3>Free Delivery</h3>
          <p>On orders above $50</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">↩️</div>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">🔒</div>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">📞</div>
          <h3>24/7 Support</h3>
          <p>Customer service</p>
        </div>
      </div>
      
    </div>
  );
};

export default HomePage;