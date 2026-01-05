import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PatientVisitHistory.css";

function PatientVisitHistory() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/patients/with-appointments")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch patient history");
        return res.json();
      })
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading patient visit history...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="visit-history-page">
      <div className="page-header">
        <h2> Patient Visit History</h2>
        <button onClick={() => navigate("/admin-dashboard")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      {patients.length === 0 ? (
        <p className="no-data">No patient visit records found.</p>
      ) : (
        <table className="visit-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Doctor</th>
              <th>Appointment Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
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
                  <td
                    className={
                      a.status === "Confirmed"
                        ? "status confirmed"
                        : a.status === "Pending"
                        ? "status pending"
                        : "status cancelled"
                    }
                  >
                    {a.status}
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

export default PatientVisitHistory;
