import React from 'react';
import { useCart } from '../../contexts/CartContext';
import './ProductGridItem.css';

const ProductGridItem = ({ product, onClick, isBestSeller }) => {
  const { addToCart } = useCart();
  
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 'M', 'Black');
    alert(`${product.name} added to cart!`);
  };

  const handleItemClick = () => {
    if (onClick) {
      onClick(product);
    }
  };

  return (
    <div className="product-grid-item" onClick={handleItemClick}>
      {isBestSeller && <div className="best-seller-badge">🏆 Best Seller</div>}
      {product.isNew && <div className="new-badge">✨ New</div>}
      {product.discount && <div className="discount-badge">-{product.discount}%</div>}
      
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button className="quick-view-btn">👁️ Quick View</button>
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating))}
          {'☆'.repeat(5 - Math.floor(product.rating))}
          <span className="rating-number">({product.rating})</span>
          <span className="reviews-count">{product.reviews} reviews</span>
        </div>
        
        <div className="product-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        <p className="product-description">{product.description}</p>
        
        <div className="product-actions">
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <span className="cart-icon">🛒</span>
            Add to Cart
          </button>
          <button className="wishlist-btn">❤️</button>
        </div>
      </div>
    </div>
  );
};

export default ProductGridItem;