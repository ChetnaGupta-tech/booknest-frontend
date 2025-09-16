import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems = [], removeFromCart } = useContext(CartContext);
  const userId = 1; // hardcoded for now

  if (!cartItems || cartItems.length === 0) return <p>Your cart is empty</p>;

  const total = cartItems.reduce(
    (acc, item) => acc + (item.book?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="cart-component">
      <h2>Cart</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            <span>{item.book?.title}</span>
            <span>
              ₹{item.book?.price} × {item.quantity}
            </span>
            <button onClick={() => removeFromCart(item.id, userId)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
