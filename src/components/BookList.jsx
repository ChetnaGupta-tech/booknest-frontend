// src/components/BookList.jsx
import React from "react";
import "./BookList.css";

const featuredBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 299.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg",
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    price: 349.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/71kxa1-0mfL.jpg",
  },
  {
    id: 3,
    title: "To Kill Mockingbird",
    author: "Harper Lee",
    price: 399.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/81OdwZ9nLnL.jpg",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 249.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/91HHqVTAJQL.jpg",
  },
];

const BookList = () => {
  return (
    <div className="booklist">
      {/* <h2>Featured Books</h2> */}
      <div className="booklist-grid">
        {featuredBooks.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} className="book-image" />
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
            <p>₹{book.price}</p>
            {/* <button>Add to Cart</button> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
