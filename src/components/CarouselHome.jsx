import React from "react";

const CarouselHome = () => {
  return (
    <div
      id="heroCarousel"
      className="carousel slide mb-5"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1500&q=80"
            className="d-block w-100"
            alt="Books Banner 1"
            style={{ objectFit: "cover", height: "500px" }}
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h2>Welcome to BookNest 📚</h2>
            <p>Find your next great read today.</p>
          </div>
        </div>

        {/* Slide 2 (fixed image URL) */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1500&q=80"
            className="d-block w-100"
            alt="Books Banner 2"
            style={{ objectFit: "cover", height: "500px" }}
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h2>Best Sellers 🔥</h2>
            <p>Browse books loved by millions of readers.</p>
            <button className="btn btn-warning">Explore</button>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1500&q=80"
            className="d-block w-100"
            alt="Books Banner 3"
            style={{ objectFit: "cover", height: "500px" }}
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h2>Exclusive Deals 💰</h2>
            <p>Get up to 50% off on selected titles.</p>
            <button className="btn btn-success">Grab Offer</button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default CarouselHome;
