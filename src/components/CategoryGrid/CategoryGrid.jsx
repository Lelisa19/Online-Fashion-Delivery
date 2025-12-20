import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryGrid.css';

const CategoryGrid = () => {
  const categories = [
    { 
      id: 1, 
      name: 'Men\'s Fashion', 
      slug: 'men', // Add slug for routing
      emoji: '👔', 
      count: 245, 
      color: '#4dabf7' 
    },
    { 
      id: 2, 
      name: 'Women\'s Fashion', 
      slug: 'women',
      emoji: '👗', 
      count: 312, 
      color: '#ff6b6b' 
    },
    { 
      id: 3, 
      name: 'Electronics', 
      slug: 'electronics',
      emoji: '📱', 
      count: 189, 
      color: '#51cf66' 
    },
    { 
      id: 4, 
      name: 'Home & Living', 
      slug: 'home',
      emoji: '🏠', 
      count: 156, 
      color: '#ff922b' 
    },
    { 
      id: 5, 
      name: 'Beauty & Care', 
      slug: 'beauty',
      emoji: '💄', 
      count: 278, 
      color: '#cc5de8' 
    },
    { 
      id: 6, 
      name: 'Shoes', 
      slug: 'shoes', // New category - need to add route
      emoji: '👟', 
      count: 134, 
      color: '#339af0' 
    },
    { 
      id: 7, 
      name: 'Accessories', 
      slug: 'accessories',
      emoji: '👜', 
      count: 98, 
      color: '#ffd43b' 
    },
    { 
      id: 8, 
      name: 'Sports', 
      slug: 'sports',
      emoji: '⚽', 
      count: 76, 
      color: '#20c997' 
    }
  ];

  return (
    <section id="categories" className="category-grid-section">
      <div className="section-header">
        <div className="header-left">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Browse through our wide range of categories</p>
        </div>
        {/* Optional: Create a categories overview page or remove this */}
        {/* <Link to="/categories" className="view-all">View All Categories →</Link> */}
      </div>
      
      <div className="category-grid">
        {categories.map(category => (
          <Link 
            to={`/category/${category.slug}`}
            key={category.id} 
            className="category-card"
            style={{ '--category-color': category.color }}
          >
            <div className="category-icon" style={{ backgroundColor: `${category.color}20` }}>
              <span className="category-emoji">{category.emoji}</span>
            </div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.count} items</p>
            </div>
            <div className="category-arrow">→</div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;