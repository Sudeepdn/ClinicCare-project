import React, { useEffect, useState } from "react";
import "./DoctorVisitHistory.css";
import { useNavigate } from "react-router-dom";

function DoctorVisitHistory() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const doctorId = localStorage.getItem("doctorId") || 1;
  const token = localStorage.getItem("token"); // ✅ JWT token
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/appointments/doctor/${doctorId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error("Access denied — please log in again.");
          }
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // ✅ Filter confirmed appointments only
        setAppointments(Array.isArray(data)
          ? data.filter((a) => a.status === "CONFIRMED")
          : []);
        setError("");
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("❌ Failed to load patient visit data");
      }
    };

    if (token) fetchAppointments();
    else setError("No authentication token found. Please log in again.");
  }, [doctorId, token]);

  return (
    <div className="doctor-visit-container">
      <h2 className="title">👩‍⚕️ Patient Visit History</h2>
      {error && <p className="text-danger">{error}</p>}
      {appointments.length === 0 ? (
        <p>No confirmed visits yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Gender</th>
              <th>Date</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.patient?.name || "Unknown"}</td>
                <td>{a.patient?.gender || "—"}</td>
                <td>{a.date || "—"}</td>
                <td>{a.time || "—"}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      navigate(`/write-prescription/${a.patient?.id}`)
                    }
                  >
                    Write Prescription
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorVisitHistory;
