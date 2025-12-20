// NewArrivals.jsx - FIXED VERSION
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { newArrivals } from '../../data/Data'; // ✅ CHANGED HERE
import './NewArrivals.css';

const NewArrivals = () => {
  // Use newArrivals directly - no need for productsData.newArrivals
  const newProducts = newArrivals; // ✅ SIMPLIFIED

  return (
    <div className="new-arrivals-page">
      <div className="new-arrivals-header">
        <h1>🆕 New Arrivals</h1>
        <p>Discover our latest products fresh off the shelf</p>
      </div>
      
      <div className="new-arrivals-grid">
        {newProducts.map(product => (
          <ProductCard 
            key={product.id}
            product={product}
            showNewBadge={true}
          />
        ))}
      </div>
      
      <div className="category-links">
        <h3>Shop by Category:</h3>
        <div className="category-buttons">
          <Link to="/category/men" className="category-btn">
            👔 Men's Fashion
          </Link>
          <Link to="/category/women" className="category-btn">
            👗 Women's Fashion
          </Link>
          <Link to="/category/electronics" className="category-btn">
            📱 Electronics
          </Link>
          <Link to="/category/home" className="category-btn">
            🏠 Home & Living
          </Link>
          <Link to="/category/beauty" className="category-btn">
            💄 Beauty & Care
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;