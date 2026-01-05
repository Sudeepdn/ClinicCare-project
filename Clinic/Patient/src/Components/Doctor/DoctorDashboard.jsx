import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaCalendarAlt, FaClock, FaHistory } from "react-icons/fa";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  // ✅ Redirect unauthorized user
  useEffect(() => {
    if (role !== "DOCTOR") {
      navigate("/login");
    }
  }, [role, navigate]);

  const cards = [
    {
      title: "Patients List",
      description: "View all registered patients in the clinic.",
      icon: <FaUsers className="card-icon users" />,
      path: "/patients-list",
    },
    {
      title: "Doctor Availability",
      description: "Check and manage your availability schedule.",
      icon: <FaCalendarAlt className="card-icon availability" />,
      path: "/doctor-availability",
    },
    {
      title: "Daily Schedule",
      description: "View today's appointments.",
      icon: <FaClock className="card-icon schedule" />,
      path: "/daily-schedule",
    },
    {
      title: "Patient History",
      description: "View your past consultations and prescriptions.",
      icon: <FaHistory className="card-icon history" />,
      path: "/doctor-history",
    },
  ];

  return (
    <div className="doctor-dashboard">
      <h2>👨‍⚕️ Doctor Dashboard</h2>
      <div className="card-container">
        {cards.map((card, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={() => navigate(card.path)}
          >
            {card.icon}
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorDashboard;
