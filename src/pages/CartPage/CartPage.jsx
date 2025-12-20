import React from 'react';
import { useCart } from "../../contexts/CartContext";
import { Link } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    cartTotal 
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <Link to="/" className="shop-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart ({cartItems.length} items)</h1>
        <Link to="/" className="continue-shopping">← Continue Shopping</Link>
      </div>
      
      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
                <button 
                  className="remove-item"
                  onClick={() => removeFromCart(index)}
                >
                  ×
                </button>
              </div>
              
              <div className="item-details">
                <h3>{item.name}</h3>
                <div className="item-variants">
                  <span>Size: {item.size}</span>
                  <span>Color: {item.color}</span>
                </div>
                <div className="item-price">${item.price.toFixed(2)}</div>
                
                <div className="item-quantity">
                  <button 
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(index, item.quantity + 1)}>
                    +
                  </button>
                </div>
              </div>
              
              <div className="item-total">
                <div>${(item.price * item.quantity).toFixed(2)}</div>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {cartTotal > 50 ? 'FREE' : '$5.99'}
            </span>
          </div>
          
          <div className="summary-row">
            <span>Tax</span>
            <span>${(cartTotal * 0.08).toFixed(2)}</span>
          </div>
          
          <div className="summary-row total">
            <span>Total</span>
            <span>
              ${(cartTotal + (cartTotal > 50 ? 0 : 5.99) + (cartTotal * 0.08)).toFixed(2)}
            </span>
          </div>
          
          <div className="summary-note">
            Free shipping on orders over $50
          </div>
          
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
          
          <div className="payment-methods">
            <span>💳</span>
            <span>📱</span>
            <span>🏦</span>
            <span>💰</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;