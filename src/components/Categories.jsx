import React from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Fiction",
      img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "Business",
      img: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Self-Help",
      img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      name: "Romance",
      img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 5,
      name: "Children",
      img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">📖 Shop by Categories</h2>
      <div className="row">
        {categories.map((cat) => (
          <div className="col-md-2 mb-4" key={cat.id}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={cat.img}
                className="card-img-top rounded"
                alt={cat.name}
                style={{ height: "150px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h6 className="card-title">{cat.name}</h6>
                <Link
                  to={`/books?category=${cat.name}`}
                  className="btn btn-outline-primary btn-sm"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
