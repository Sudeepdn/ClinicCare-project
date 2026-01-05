import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorList.css";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/doctors")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch doctors");
        return res.json();
      })
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading doctors...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="doctor-list-page">
      {/* Header */}
      <div className="doctor-header">
        <h2 className="doctor-title">👨‍⚕️ Doctors Present in Clinic</h2>
        <button onClick={() => navigate("/admin-dashboard")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      {/* Doctor Table */}
      {doctors.length === 0 ? (
        <p className="no-data">No doctors found.</p>
      ) : (
        <table className="doctor-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>{doc.email}</td>
                <td>{doc.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Action Buttons Section */}
      <div className="doctor-actions">
        <button className="btn-action add" onClick={() => navigate("/add-doctor")}>
           Add Doctor
        </button>
         <button
         onClick={() => navigate("/doctor-management")}  className="btn-view">
           Manage Doctors
        </button>
      </div>
    </div>
  );
}

export default DoctorList;
