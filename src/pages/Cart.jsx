// src/pages/Cart.jsx
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, fetchCart, removeFromCart, clearCart } = useCart();
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user ? user.id : null;

  // Fetch cart on load
  useEffect(() => {
    if (userId) fetchCart(userId);
  }, [userId, fetchCart]);

  const handleRemove = async (cartId) => {
    await removeFromCart(cartId, userId);
    setMessage("Item removed from cart");
    setTimeout(() => setMessage(""), 1500);
  };

  const handleClear = async () => {
    await clearCart(userId);
    setMessage("Cart cleared");
    setTimeout(() => setMessage(""), 1500);
  };

  // Total price
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + (item.book?.price || 0) * item.quantity,
    0
  );

  if (!userId) return <p>Please login to view cart.</p>;

  return (
    <div className="cart-page" style={{ padding: "20px" }}>
      <h2>Your Shopping Cart</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map(item => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                marginBottom: "10px",
                padding: "10px",
              }}
            >
              <h3>{item.book?.title}</h3>
              <p>Author: {item.book?.author}</p>
              <p>Price: ₹{item.book?.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => handleRemove(item.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
          <button onClick={handleClear}>Clear Cart</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
