// src/components/Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} BookNest. All rights reserved.</p>
      <p>
        Built with ❤️ using React & Spring Boot | <a href="#">Privacy Policy</a>
      </p>
    </footer>
  );
};

export default Footer;
