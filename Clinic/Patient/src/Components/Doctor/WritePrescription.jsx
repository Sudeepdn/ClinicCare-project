import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackButtonDoctor from "../common/BackButtonDoctor";   // ✅ Correct import

import "./WritePrescription.css";

function WritePrescription() {
  const { appointmentId } = useParams();
  const doctorId = localStorage.getItem("doctorId") || 1;

  const [diagnosis, setDiagnosis] = useState("");
  const [medicines, setMedicines] = useState("");
  const [patientId, setPatientId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8080/api/appointments/${appointmentId}`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setPatientId(data.patient.id);
      })
      .catch(() => alert("Failed to load appointment details."));
  }, [appointmentId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!patientId) {
      alert("Patient ID not loaded yet.");
      return;
    }

    const prescription = {
      doctor: { id: doctorId },
      patient: { id: patientId },
      diagnosis,
      medicines,
    };

    fetch("http://localhost:8080/api/prescriptions/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify(prescription),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save");
        return res.json();
      })
      .then(() => {
        alert("✅ Prescription saved successfully!");
        navigate("/doctor-history");
      })
      .catch(() => alert("❌ Failed to save prescription."));
  };

  return (
    <div className="prescription-page">
 <div className="back-btn-wrapper">
    <BackButtonDoctor />
  </div>
      <div className="prescription-card">
        <h2>🩺 Write Prescription</h2>

        <form onSubmit={handleSubmit}>
          <label>Diagnosis</label>
          <textarea
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />

          <label>Medicines</label>
          <textarea
            value={medicines}
            onChange={(e) => setMedicines(e.target.value)}
          />

          <button type="submit" className="btn-submit">
            Save Prescription
          </button>
        </form>
      </div>
    </div>
  );
}

export default WritePrescription;
