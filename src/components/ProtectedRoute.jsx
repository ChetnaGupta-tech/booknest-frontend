// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

// `children` = page/component that needs protection
const ProtectedRoute = ({ children }) => {
  // ✅ Check user in localStorage
  const user = localStorage.getItem("user");

  if (!user) {
    // Redirect to login if not logged in
    return <Navigate to="/login" replace />;
  }

  return children; // render the protected component
};

export default ProtectedRoute;
