import { CartProvider } from "./CartContext.jsx";

const Cart = () => {
  const { cartItems } = useCart()

  if (cartItems.length === 0) {
    return <h2>Your cart is empty</h2>
  }

  return (
    <div>
      <h2>Cart</h2>
      {cartItems.map((item, index) => (
        <div key={index}>
          <p>{item.name}</p>
          <p>Qty: {item.quantity}</p>
        </div>
      ))}
    </div>
  )
}

export default Cart
