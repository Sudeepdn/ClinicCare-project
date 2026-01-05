import React, { useEffect, useState } from "react";
import "./AppointmentConfirmation.css";

function AppointmentConfirmation() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Get JWT token (safe fallback added)
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    const fetchAppointments = async () => {

      if (!token) {
        setError("❌ No authentication token found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:8080/api/appointments/patient/me/confirmed",
          {
            headers: {
              Authorization: `Bearer ${token}`
,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error("You are not authorized to view this data (403)");
          }
          throw new Error("Failed to fetch appointments");
        }

        const data = await response.json();
        setAppointments(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        console.error("Error fetching appointments:", err);
        setError("❌ Failed to load appointments");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [token]);

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <h2 className="text-primary text-center mb-4">Appointment Confirmation</h2>

        {loading ? (
          <p className="text-center text-muted">Loading your confirmed appointments...</p>
        ) : error ? (
          <p className="text-center text-danger">{error}</p>
        ) : appointments.length === 0 ? (
          <p className="text-center text-muted">No confirmed appointments found.</p>
        ) : (
          <table className="table table-striped table-bordered">
            <thead className="bg-primary text-white">
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a, index) => (
                <tr key={a.id || index}>
                  <td>{a.id}</td>
                  <td>{a.doctor?.name || "Unknown Doctor"}</td>
                  <td>{a.date || "—"}</td>
                  <td>{a.time || "—"}</td>
                  <td>
                    <span
                      className={`badge ${
                        a.status === "CONFIRMED"
                          ? "bg-success"
                          : a.status === "REJECTED"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {a.status || "PENDING"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AppointmentConfirmation;
