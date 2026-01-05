import React from "react";
import { useNavigate } from "react-router-dom";
import "./BackButtonDoctor.css";

function BackButtonDoctor() {
  const navigate = useNavigate();

  return (
    <button className="back-btn-doctor" onClick={() => navigate("/doctor-dashboard")}>
      ⬅ Back to Dashboard
    </button>
  );
}

export default BackButtonDoctor;
