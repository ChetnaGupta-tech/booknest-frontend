import React from "react";

const FeaturedBooks = () => {
  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      price: "Rs.299",
      img: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
    },
    {
      id: 2,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      price: "Rs.499",
      img: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
    },
    {
      id: 3,
      title: "Ikigai",
      author: "Héctor García, Francesc Miralles",
      price: "Rs.399",
      img: "https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg",
    },
    {
      id: 4,
      title: "Rich Dad Poor Dad",
      author: "Robert T. Kiyosaki",
      price: "Rs.299",
      img: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">📚 Featured Books</h2>
      <div className="row">
        {books.map((book) => (
          <div className="col-md-3 mb-4" key={book.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={book.img}
                className="card-img-top"
                alt={book.title}
                style={{ height: "300px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text text-muted">{book.author}</p>
                <p className="fw-bold">{book.price}</p>
                <div className="mt-auto">
                  <button className="btn btn-primary btn-sm me-2">Add to Cart</button>
                  <button className="btn btn-outline-secondary btn-sm">Details</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedBooks;
