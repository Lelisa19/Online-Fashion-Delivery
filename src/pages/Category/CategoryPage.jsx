// src/pages/Category/CategoryPage.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProductsByCategory } from '../../data/Data';
import './CategoryPage.css';

const CategoryPage = () => {
  const { categorySlug } = useParams();
  
  // Define category information
  const categoryInfo = {
    men: {
      title: "Men's Fashion",
      icon: "👔",
      description: "Trendy clothing, footwear & accessories for men",
      materials: ["Cotton", "Denim", "Leather", "Polyester", "Wool"]
    },
    women: {
      title: "Women's Fashion",
      icon: "👗",
      description: "Latest women's clothing, bags & jewelry",
      materials: ["Silk", "Chiffon", "Linen", "Velvet", "Lace"]
    },
    electronics: {
      title: "Electronics",
      icon: "📱",
      description: "Latest gadgets, devices & accessories",
      materials: ["Aluminum", "Glass", "Plastic", "Metal", "Gorilla Glass"]
    },
    home: {
      title: "Home & Living",
      icon: "🏠",
      description: "Furniture, decor & kitchen essentials",
      materials: ["Wood", "Ceramic", "Cotton", "Glass", "Metal"]
    },
    beauty: {
      title: "Beauty & Care",
      icon: "💄",
      description: "Skincare, makeup & personal care",
      materials: ["Natural Oils", "Vitamin C", "Hyaluronic Acid", "Beeswax", "Clay"]
    },
    shoes: {
      title: "Shoes",
      icon: "👟",
      description: "Footwear for all occasions",
      materials: ["Leather", "Canvas", "Suede", "Rubber", "Mesh"]
    },
    accessories: {
      title: "Accessories",
      icon: "👜",
      description: "Bags, watches, jewelry & more",
      materials: ["Leather", "Metal", "Fabric", "Plastic", "Wood"]
    },
    sports: {
      title: "Sports",
      icon: "⚽",
      description: "Sportswear & equipment",
      materials: ["Polyester", "Spandex", "Nylon", "Rubber", "Foam"]
    }
  };
  
  // Get the current category
  const currentCategory = categoryInfo[categorySlug] || {
    title: categorySlug ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1) : "Category",
    icon: "📦",
    description: "Browse products in this category",
    materials: []
  };
  
  // Get products for this category
  const categoryProducts = getProductsByCategory(categorySlug) || [];

  return (
    <div className="category-page">
      {/* Category Header */}
      <div className="category-header">
        <h1>{currentCategory.icon} {currentCategory.title}</h1>
        <p>{currentCategory.description}</p>
      </div>
      
      {/* Materials Filter */}
      {currentCategory.materials.length > 0 && (
        <div className="materials-section">
          <h3>Common Materials in {currentCategory.title}:</h3>
          <div className="materials-tags">
            {currentCategory.materials.map((material, index) => (
              <span key={index} className="material-tag">
                {material}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Products Grid */}
      <div className="category-products">
        <h2>Available Products</h2>
        {categoryProducts.length > 0 ? (
          <div className="products-grid">
            {categoryProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                showCategory={false}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <p>No products found in this category yet.</p>
            <Link to="/" className="shop-btn">Continue Shopping</Link>
          </div>
        )}
      </div>
      
      {/* Navigation Links */}
      <div className="category-navigation">
        <Link to="/new" className="nav-link">
          ← Back to New Arrivals
        </Link>
        <Link to="/" className="nav-link">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

// ✅ MAKE SURE YOU HAVE THIS EXPORT DEFAULT
export default CategoryPage;