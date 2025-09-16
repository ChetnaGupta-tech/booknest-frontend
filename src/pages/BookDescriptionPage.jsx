// src/pages/BookDescriptionPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./BookDescriptionPage.css";

const BookDescriptionPage = () => {
  const { id } = useParams(); // Book ID from URL
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user ? user.id : null;

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:8081/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch book:", err);
        setLoading(false);
      });
  }, [id, navigate, user]);

  const handleAdd = async () => {
    try {
      await addToCart(userId, book.id, 1);
      setMessage("Book added to cart!");
      setTimeout(() => setMessage(""), 1500);
    } catch (err) {
      setMessage("Failed to add to cart");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  if (loading) return <p>Loading book details...</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <div className="book-desc-page">
      {message && <p className="auth-message">{message}</p>}

      <div className="book-desc-card">
        <img
          src={
            book.image && book.image.trim() !== ""
              ? book.image
              : "https://via.placeholder.com/200x300?text=No+Image"
          }
          alt={book.title}
        />
        <div className="book-desc-info">
          <h2>{book.title}</h2>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>Price:</strong> ₹{book.price}</p>
          <p><strong>Stock:</strong> {book.stock}</p>
          <p className="book-full-desc">{book.description}</p>
          <button onClick={handleAdd} className="add-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDescriptionPage;
