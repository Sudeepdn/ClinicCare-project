import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="homepage">

      <section className="hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>
          <p>Book appointments, view schedules, and manage your clinic seamlessly.</p>
          <Link to="/book-appointment" className="btn-primary">
            Book Appointment
          </Link>
        </div>
      </section>

      <section className="about">
        <h2>About Our System</h2>
        <p>
          The Clinic Appointment Management System helps patients book appointments effortlessly,
          doctors manage their daily schedules, and administrators track clinic operations efficiently.
        </p>
      </section>

      <section className="features">
        <h2>Key Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" alt="Doctor Dashboard" />
            <h3>Doctor Dashboard</h3>
            <p>View and manage daily appointments and patient records.</p>
          </div>
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3095/3095583.png" alt="Appointment Booking" />
            <h3>Appointment Booking</h3>
            <p>Book appointments easily and receive timely reminders.</p>
          </div>
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png" alt="Prescriptions" />
            <h3>Prescription Management</h3>
            <p>Doctors can add, view, and download prescriptions in PDF format.</p>
          </div>
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3652/3652191.png" alt="Availability" />
            <h3>Availability Calendar</h3>
            <p>Track doctor availability and avoid scheduling conflicts.</p>
          </div>
        </div>
      </section>

      <section className="roles">
        <h2>Login as</h2>
        <div className="role-buttons">
          <Link to="/login" className="btn-secondary">Patient</Link>
          <Link to="/login" className="btn-secondary">Doctor</Link>
          <Link to="/login" className="btn-secondary">Admin</Link>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
