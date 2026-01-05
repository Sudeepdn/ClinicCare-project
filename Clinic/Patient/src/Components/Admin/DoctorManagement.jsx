import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorManagement.css";

function DoctorManagement() {
  const [doctors, setDoctors] = useState([]);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    availableDates: "",
  });
  const navigate = useNavigate();

  // Fetch doctors
  useEffect(() => {
    fetch("http://localhost:8080/api/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  // Delete doctor
  const deleteDoctor = (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    fetch(`http://localhost:8080/api/doctors/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          alert("Doctor deleted successfully!");
          setDoctors(doctors.filter((doc) => doc.id !== id));
        } else {
          alert("Failed to delete doctor.");
        }
      })
      .catch(() => alert("Error deleting doctor."));
  };

  // Open edit form
  const startEdit = (doctor) => {
    setEditingDoctor(doctor.id);
    setFormData({ ...doctor });
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleUpdate = (e) => {
    e.preventDefault();

    fetch(`http://localhost:8080/api/doctors/${editingDoctor}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (res.ok) {
          alert("Doctor updated successfully!");
          setDoctors(
            doctors.map((doc) =>
              doc.id === editingDoctor ? { ...formData, id: doc.id } : doc
            )
          );
          setEditingDoctor(null);
        } else {
          alert("Failed to update doctor.");
        }
      })
      .catch(() => alert("Error updating doctor."));
  };

  return (
    <div className="doctor-management-page">
      <div className="header">
        <h2>🩺 Manage Doctors</h2>
        <button onClick={() => navigate("/admin-dashboard")} className="btn-back">
          ⬅ Back to Dashboard
        </button>
      </div>

      <table className="doctor-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Specialization</th>
            <th>Available Dates</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              {editingDoctor === doc.id ? (
                <>
                  <td>{doc.id}</td>
                  <td>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      name="availableDates"
                      value={formData.availableDates}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <button onClick={handleUpdate} className="btn-save">
                       Save
                    </button>
                    <button
                      onClick={() => setEditingDoctor(null)}
                      className="btn-cancel"
                    >
                      ❌ Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td>{doc.id}</td>
                  <td>{doc.name}</td>
                  <td>{doc.email}</td>
                  <td>{doc.phone}</td>
                  <td>{doc.specialization}</td>
                  <td>{doc.availableDates}</td>
                  <td>
                    <button
                      onClick={() => startEdit(doc)}
                      className="btn-edit"
                    >
                       Edit
                    </button>
                    <button
                      onClick={() => deleteDoctor(doc.id)}
                      className="btn-delete"
                    >
                       Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DoctorManagement;
