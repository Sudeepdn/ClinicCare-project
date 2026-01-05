import React, { useEffect, useState } from "react";
import "./DoctorDailySchedule.css";

function DoctorDailySchedule() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token"); // get JWT

  // Fetch today's appointments for logged-in doctor
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8080/api/appointments/doctor/today", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to load appointments");

      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      setMessage(`Appointment ${newStatus.toLowerCase()} successfully!`);

      // Refresh list immediately
      fetchAppointments();
    } catch (error) {
      console.error("Error updating status:", error);
      setMessage("Error updating appointment status");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="doctor-schedule-container">
      <h2 className="title">🩺 Doctor Daily Schedule</h2>

      {message && <p className="message">{message}</p>}

      {appointments.length === 0 ? (
        <p>No appointments found for today.</p>
      ) : (
        <table className="schedule-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.patient?.name}</td>
                <td>{a.patient?.gender}</td>
                <td>{a.patient?.age}</td>
                <td>{a.patient?.phone}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>
                  <span
                    className={`status-badge ${
                      a.status === "CONFIRMED"
                        ? "confirmed"
                        : a.status === "REJECTED"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td>
                 {a.status.toUpperCase() === "PENDING" ? (

                    <div className="action-buttons">
                      <button
                        className="confirm-btn"
                        onClick={() => handleStatusChange(a.id, "CONFIRMED")}
                      >
                        Confirm
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleStatusChange(a.id, "REJECTED")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span>No Action</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorDailySchedule;
