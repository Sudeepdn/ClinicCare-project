import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");


  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch data with JWT Authorization header
  useEffect(() => {
    fetch("http://localhost:8080/api/doctors", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch(() => console.error("Failed to load doctors"));
  }, [token]);

  useEffect(() => {
    fetch("http://localhost:8080/api/appointments", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch(() => console.error("Failed to load appointments"));
  }, [token]);

  useEffect(() => {
    fetch("http://localhost:8080/api/patients/with-appointments", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setPatients(data))
      .catch(() => console.error("Failed to load patient history"));
  }, [token]);

  const checkAvailability = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/availability", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAvailability(data))
      .finally(() => setLoading(false));
  };

  return (
    <div className="admin-dashboard">
      <h2 className="dashboard-title">🩺 Admin Dashboard</h2>

      <div className="card-container">
        <div className="dashboard-card">
          <h3>Doctors</h3>
          <p>{doctors.length} Registered</p>
          <button onClick={() => navigate("/doctor-list")} className="btn-view">
            View Doctors
          </button>
        </div>

        <div className="dashboard-card">
          <h3>Appointments</h3>
          <p>{appointments.length} Total</p>
          <button
            onClick={() => navigate("/appointment-list")}
            className="btn-view"
          >
            View Appointments
          </button>
        </div>

        <div className="dashboard-card">
          <h3>Doctor Availability</h3>
          <button onClick={() => navigate("/admin-doctor-availability")} className="btn-view">
            Check Availability
          </button>
          {loading ? (
            <p>Loading...</p>
          ) : (
            availability.length > 0 && (
              <p>
                Available:{" "}
                {availability.map((d) => d.name).join(", ") ||
                  "No doctors available"}
              </p>
            )
          )}
        </div>

        <div className="dashboard-card">
          <h3>Patient Visit History</h3>
          <p>{patients.length} Patients</p>
          <button
            onClick={() => navigate("/patient-history")}
            className="btn-view"
          >
            View History
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
