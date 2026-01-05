import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function PatientHistory() {
  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const doctorId = 1; // Replace with logged-in doctor ID

  useEffect(() => {
    fetch(`http://localhost:8080/api/patients/by-doctor/${doctorId}`)
      .then((res) => res.json())
      .then((data) => setPatients(data))
      .catch(() => setMessage("❌ Failed to load patient visit data."));
  }, [doctorId]);

  return (
    <div className="doctor-history-page">
      <div className="page-header">
        <h2>🧾 Patient Visit History</h2>
        <button onClick={() => navigate("/doctors")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      {message && <p className="error">{message}</p>}

      {patients.length === 0 ? (
        <p className="no-data">No patients visited yet.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Last Visit</th>
              <th>Action</th>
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
                  <td>{a.date}</td>
                  <td>
                    <button
                      className="btn-prescription"
                      onClick={() =>
                        navigate(`/write-prescription/${a.id}`)
                      }
                    >
                      ✍ Write Prescription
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

export default PatientHistory;
