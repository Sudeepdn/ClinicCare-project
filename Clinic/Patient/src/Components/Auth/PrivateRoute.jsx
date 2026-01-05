import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Protects routes based on login & role.
 * @param {JSX.Element} children - Component to render if authorized
 * @param {Array} roles - Allowed roles (e.g. ['ADMIN', 'DOCTOR'])
 */
const PrivateRoute = ({ children, roles }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // 🔐 If not logged in, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ❌ If logged in but not authorized for this role
  if (roles && !roles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  // ✅ Authorized
  return children;
};

export default PrivateRoute;
