import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  // Fetch stored user details
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  // Logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">ClinicCare</h2>
      <ul>
        {/* 🏠 Common link for everyone */}
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* 👩‍🦰 Patient Role */}
        {role === "PATIENT" && (
          <>
            <li>
              <Link to="/patient-dashboard">Patients</Link>
            </li>
            <li>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {/* 👨‍⚕️ Doctor Role */}
        {role === "DOCTOR" && (
          <>
            <li>
              <Link to="/doctors">Doctors</Link>
            </li>
            <li>
              <Link to="/appointments">Appointments</Link>
            </li>
            <li>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {/* 🧑‍💼 Admin Role */}
        {role === "ADMIN" && (
          <>
            <li>
              <Link to="/doctors">Doctors</Link>
            </li>
            <li>
              <Link to="/patients">Patients</Link>
            </li>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
            <li>
              <Link to="/appointments">Appointments</Link>
            </li>
            <li>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {/* 👤 Guest (not logged in) */}
        {!role && (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
