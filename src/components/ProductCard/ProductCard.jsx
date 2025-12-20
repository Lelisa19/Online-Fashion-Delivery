import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, showNewBadge = false, showCategory = true }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="product-card">
      {/* Sale Badge */}
      {product.discountPrice && (
        <div className="sale-badge">
          <span>SALE</span>
          <span>{Math.round((1 - product.discountPrice/product.price) * 100)}% OFF</span>
        </div>
      )}
      
      {/* New Badge */}
      {showNewBadge && product.isNew && (
        <div className="new-badge">NEW</div>
      )}
      
      {/* Product Image */}
      <div className="product-image">
        <img src={product.image || "/placeholder.jpg"} alt={product.name} />
      </div>
      
      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        {showCategory && product.category && (
          <Link to={`/category/${product.category}`} className="product-category">
            {product.category}
          </Link>
        )}
        
        {/* Materials/Details */}
        {product.material && (
          <p className="product-material">
            <strong>Material:</strong> {product.material}
          </p>
        )}
        
        {product.brand && (
          <p className="product-brand">
            <strong>Brand:</strong> {product.brand}
          </p>
        )}
        
        {/* Price */}
        <div className="product-price">
          {product.discountPrice ? (
            <>
              <span className="original-price">${product.price}</span>
              <span className="current-price">${product.discountPrice}</span>
            </>
          ) : (
            <span className="current-price">${product.price}</span>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            🛒 Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="view-details-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;