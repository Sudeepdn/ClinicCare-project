import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./DoctorAvailability.css";

function DoctorAvailability() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Format date to yyyy-MM-dd
  const formatDate = (date) => date.toISOString().split("T")[0];

 const fetchDoctors = (date) => {
  setLoading(true);

  const token = localStorage.getItem("token");

  fetch(`http://localhost:8080/api/availability?date=${date}`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  })
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    })
    .then((data) => {
      console.log("Doctor data:", data);
      setDoctors(Array.isArray(data) ? data : []);
      setMessage(data.length === 0 ? "No doctors available on this date." : "");
    })
    .catch((err) => {
      console.error("Error fetching:", err);
      setDoctors([]);
      setMessage("❌ Failed to load data");
    })
    .finally(() => setLoading(false));
};


  useEffect(() => {
    fetchDoctors(formatDate(selectedDate));
  }, [selectedDate]);

  return (
    <div className="availability-container">
      <h2>Doctor Availability Calendar</h2>
      <p>Select a date to view available doctors.</p>

      <div className="calendar-section">
        <Calendar onChange={setSelectedDate} value={selectedDate} />
      </div>

      <div className="doctor-list">
        <h3>
          Availability on: <span>{selectedDate.toDateString()}</span>
        </h3>

        {loading ? (
          <p>Loading...</p>
        ) : message ? (
          <p className="no-data">{message}</p>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Phone</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.name}</td>
                  <td>{doc.specialization}</td>
                  <td>{doc.phone}</td>
                  <td>{doc.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default DoctorAvailability;
