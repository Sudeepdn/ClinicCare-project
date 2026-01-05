import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddDoctor.css";

function AddDoctor() {
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    available_dates: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setDoctor({ ...doctor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8080/api/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add doctor");
        return res.json();
      })
      .then(() => {
        setMessage("✅ Doctor added successfully!");
        setTimeout(() => navigate("/doctor-list"), 1500);
      })
      .catch(() => setMessage("❌ Error adding doctor"));
  };

  return (
    <div className="add-doctor-page">
      <div className="form-container">
        <h2>Add New Doctor</h2>

        <form onSubmit={handleSubmit} className="doctor-form">
          <input
            type="text"
            name="name"
            placeholder="Doctor Name"
            value={doctor.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={doctor.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={doctor.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={doctor.specialization}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="available_dates"
            value={doctor.available_dates}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-submit">
            ➕ Add Doctor
          </button>
        </form>

        {message && <p className="form-message">{message}</p>}

        <button onClick={() => navigate("/doctor-list")} className="btn-back">
          ⬅ Back to Doctor List
        </button>
      </div>
    </div>
  );
}

export default AddDoctor;
