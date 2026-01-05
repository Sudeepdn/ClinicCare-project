import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorAvailabilityPage.css";

function DoctorAvailabilityPage() {
  const [selectedDate, setSelectedDate] = useState("");
  const [availability, setAvailability] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const checkAvailability = () => {
    if (!selectedDate) {
      setMessage("⚠️ Please select a date first.");
      return;
    }

    setLoading(true);
    setMessage("");

    fetch(`http://localhost:8080/api/availability?date=${selectedDate}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setAvailability(data);
        setFilteredDoctors(data);
        if (data.length === 0) {
          setMessage("❌ No doctors available on this date.");
        } else {
          const specs = [...new Set(data.map((d) => d.specialization))];
          setSpecializations(specs);
        }
      })
      .catch(() => setMessage("⚠️ Error fetching doctor availability."))
      .finally(() => setLoading(false));
  };

  const filterBySpecialization = (spec) => {
    setSelectedSpec(spec);
    if (spec === "" || spec === "All") {
      setFilteredDoctors(availability);
    } else {
      setFilteredDoctors(availability.filter((d) => d.specialization === spec));
    }
  };

  return (
    <div className="availability-page">
      <div className="page-header">
        <h2>Check Doctor Availability</h2>
        <button onClick={() => navigate("/admin-dashboard")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      <div className="date-input-container">
        <label htmlFor="date">Select a Date:</label>
        <input
          type="date"
          id="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
        <button onClick={checkAvailability} className="btn-check">
           Check Availability
        </button>
      </div>

      {specializations.length > 0 && (
        <div className="filter-container">
          <label htmlFor="specialization">Filter by Specialization:</label>
          <select
            id="specialization"
            value={selectedSpec}
            onChange={(e) => filterBySpecialization(e.target.value)}
          >
            <option value="All">All</option>
            {specializations.map((spec, idx) => (
              <option key={idx} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading && <p className="loading">Loading...</p>}
      {message && <p className="message">{message}</p>}

      {filteredDoctors.length > 0 && (
        <table className="availability-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Doctor Name</th>
              <th>Specialization</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Available Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredDoctors.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>{doc.email}</td>
                <td>{doc.phone}</td>
                <td>{doc.available_dates}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorAvailabilityPage;
