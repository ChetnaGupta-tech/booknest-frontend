// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart items for a specific user
  const fetchCart = async (userId) => {
    try {
      const res = await fetch(`http://localhost:8081/api/cart/${userId}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setCartItems(data);
      return data;
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    }
  };

  // Add item to cart
  const addToCart = async (userId, bookId, quantity = 1) => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/cart/add?userId=${userId}&bookId=${bookId}&quantity=${quantity}`,
        { method: "POST" }
      );

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      await res.json(); // discard body, backend already added
      // ✅ Ensure cart state refreshes
      await fetchCart(userId);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  // Remove item from cart
  const removeFromCart = async (cartId, userId) => {
    try {
      const res = await fetch(`http://localhost:8081/api/cart/remove/${cartId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      await fetchCart(userId);
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  // Clear the cart
  const clearCart = async (userId) => {
    try {
      const res = await fetch(`http://localhost:8081/api/cart/clear/${userId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      setCartItems([]);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, fetchCart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
export default CartContext;