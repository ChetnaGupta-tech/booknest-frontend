// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";

function Header() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <header style={headerStyle}>
      <div style={logoContainer}>
        <Link to="/" style={logoStyle}>📚BookNest</Link>
      </div>

      <nav style={navStyle}>
        <Link to="/" style={navLinkStyle}>Home</Link>
        <Link to="/books" style={navLinkStyle}>Books</Link>

        {/* Cart hamesha dikhe */}
        <Link to="/cart" style={navLinkStyle}>Cart ({totalItems})</Link>

        {user ? (
          <span
            onClick={handleLogout}
            style={{ ...navLinkStyle, cursor: "pointer" }}
          >
            Logout
          </span>
        ) : (
          <>
            <Link to="/login" style={navLinkStyle}>Login</Link>
            <Link to="/register" style={navLinkStyle}>Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 50px",
  background: "linear-gradient(90deg, #ff9966, #ff5e62)",
  color: "#fff",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
};

const logoContainer = { fontSize: "1.8rem", fontWeight: "bold" };
const logoStyle = { textDecoration: "none", color: "#fff" };
const navStyle = { display: "flex", gap: "25px", fontSize: "1rem", fontWeight: "500", alignItems: "center" };
const navLinkStyle = { textDecoration: "none", color: "#fff", transition: "color 0.3s" };

export default Header;
