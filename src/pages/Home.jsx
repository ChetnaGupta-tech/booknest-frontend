import React from "react";
import CarouselHome from "../components/CarouselHome";
import BookList from "../components/BookList";

function Home() {
  return (
    <div>
      <CarouselHome /> {/* your carousel component */}
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>Featured Books</h2>
      <BookList />
    </div>
  );
}

export default Home;
