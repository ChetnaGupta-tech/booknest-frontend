// src/pages/BooksPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./BooksPage.css";

const categories = [
  "All",
  "Classics",
  "Dystopian",
  "Romance",
  "Science",
  "Fantasy",
  "Philosophy",
  "History",
  "Thriller",
  "Self-Help",
  "Finance",
];

const BooksPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const [allBooks, setAllBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [searchText, setSearchText] = useState("");

  // Get logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user ? user.id : null;

  useEffect(() => {
    if (!user) navigate("/login");
  }, [navigate, user]);

  // Fetch all books
  useEffect(() => {
    fetch("http://localhost:8081/api/books")
      .then((res) => res.json())
      .then((data) => {
        setAllBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch books:", err);
        setLoading(false);
      });
  }, []);

  // Filter books
  const filteredBooks = allBooks.filter((book) => {
    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;
    const matchesSearch =
      searchText === "" ||
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle Add to Cart
  const handleAdd = async (bookId) => {
    try {
      await addToCart(userId, bookId, 1);
      setMessage("Book added to cart!");
      setTimeout(() => setMessage(""), 1500);
    } catch (err) {
      setMessage("Failed to add to cart");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  if (loading) return <p>Loading books...</p>;

  return (
    <div className="books-page">
      <h2>Browse Books</h2>

      {message && <p className="auth-message">{message}</p>}

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cat === selectedCategory ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <p>No books found.</p>
        ) : (
          filteredBooks.map((book) => (
            <div key={book.id} className="book-card">
              <img
                src={
                  book.image && book.image.trim() !== ""
                    ? book.image
                    : "https://via.placeholder.com/150x220?text=No+Image"
                }
                alt={book.title}
              />
              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <p>₹{book.price}</p>
                <div className="book-actions-vertical">
                  <Link to={`/books/${book.id}`}>
                    <button className="view-details-btn">View Details</button>
                  </Link>
                  <button
                    onClick={() => handleAdd(book.id)}
                    className="add-cart-btn"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BooksPage;
