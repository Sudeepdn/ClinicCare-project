import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AppointmentList.css";

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Retrieve token from localStorage
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/appointments", {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error("Access denied. Please log in again.");
          }
          throw new Error("Failed to fetch appointments");
        }

        const data = await response.json();
        setAppointments(data);
        setError("");
      } catch (err) {
        console.error("Error fetching appointments:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAppointments();
    } else {
      setError("No authentication token found. Please log in again.");
      setLoading(false);
    }
  }, [token]);

  if (loading) return <div className="loading">Loading appointments...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="appointment-page">
      <div className="page-header">
        <h2>All Booked Appointments</h2>
        <button onClick={() => navigate("/admin-dashboard")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      {appointments.length === 0 ? (
        <p className="no-data">No appointments found.</p>
      ) : (
        <table className="appointment-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Doctor Name</th>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.doctor?.name || "N/A"}</td>
                <td>{a.patient?.name || "N/A"}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td
                  className={
                    a.status === "CONFIRMED"
                      ? "status confirmed"
                      : a.status === "PENDING"
                      ? "status pending"
                      : "status cancelled"
                  }
                >
                  {a.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AppointmentList;
