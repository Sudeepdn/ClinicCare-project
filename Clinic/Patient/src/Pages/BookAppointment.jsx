import React, { useEffect, useState } from "react";
import "./BookAppointment.css";

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Get token from localStorage
  const token = localStorage.getItem("token");

  // ✅ Fetch doctors with Authorization header
  useEffect(() => {
    fetch("http://localhost:8080/api/doctors", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 403) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setDoctors(Array.isArray(data) ? data : []))
      .catch(() => setDoctors([]));
  }, [token]);

  const handleSubmit = (e) => {
    e.preventDefault();

  const appointment = {
  doctor: { id: doctorId },
  date,
  time
};

fetch("http://localhost:8080/api/appointments/book", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  },
  body: JSON.stringify(appointment)
})

      .then((res) => res.json())
      .then(() => {
        setMessage("✅ Appointment request sent! Wait for doctor confirmation.");
        setName("");
        setGender("");
        setPhone("");
        setEmail("");
        setAge("");
        setDoctorId("");
        setDate("");
        setTime("");
      })
      .catch(() => setMessage("❌ Something went wrong. Try again."));
  };

  return (
    <div className="appointment-container">
      <h2 className="appointment-title">Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Phone</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Age</label>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} required />

        <label>Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.name} ({doc.specialization})
            </option>
          ))}
        </select>

        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

        <label>Time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />

        <button type="submit">Confirm Booking</button>
      </form>

      {message && <p className="appointment-message">{message}</p>}
    </div>
  );
}

export default BookAppointment;
