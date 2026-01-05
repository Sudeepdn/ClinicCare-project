import React, { useEffect, useState } from "react";
import "./PatientList.css";

function PatientsList() {
  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/api/patients/with-appointments", {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then((res) => {
      if (res.status === 403) throw new Error("Forbidden");
      if (!res.ok) throw new Error("Failed to fetch patients");
      return res.json();
    })
    .then((data) => {
      setPatients(data);
      setLoading(false);
    })
    .catch(() => {
      setMessage("❌ Failed to load patients");
      setLoading(false);
    });
}, []);



  // 🗑️ Delete specific appointment by ID
  const handleDelete = (appointmentId) => {
    if (!window.confirm("Are you sure you want to delete this visit record?"))
      return;

    fetch(`http://localhost:8080/api/appointments/${appointmentId}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          alert("✅ Visit deleted successfully!");
          // Remove appointment from UI
          setPatients((prevPatients) =>
            prevPatients.map((p) => ({
              ...p,
              appointments: p.appointments.filter((a) => a.id !== appointmentId),
            }))
          );
        } else {
          alert("❌ Failed to delete visit.");
        }
      })
      .catch(() => alert("⚠️ Error deleting visit record."));
  };

  if (loading) return <p className="loading">Loading patients...</p>;

  return (
    <div className="patients-container">
      <h2 className="page-title">🧍 Registered Patients & Visits</h2>
      {message && <p className="error">{message}</p>}

      {patients.length === 0 ? (
        <p className="no-data">No patients found.</p>
      ) : (
        <table className="patients-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
              {console.log("Patients state:", patients)}
            {patients.map((p) =>
              p.appointments?.map((a) => (
                <tr key={`${p.id}-${a.id}`}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.gender}</td>
                  <td>{p.phone}</td>
                  <td>{a.doctor?.name || "Unknown"}</td>
                  <td>{a.date}</td>
                  <td>{a.status}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(a.id)}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PatientsList;
