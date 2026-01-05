import React from "react";
import { useNavigate } from "react-router-dom";
import "./PatientDashboard.css";
import { CalendarDays, ClipboardList, CheckCircle, FileDown } from "lucide-react"; // icons

const PatientDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="patient-dashboard">
      <div className="dashboard-overlay">
        <div className="dashboard-content">
          <h2 className="dashboard-title">Patient Dashboard</h2>
          <p className="dashboard-subtitle">
            Manage your appointments, confirmations, and prescriptions easily.
          </p>

          <div className="dashboard-grid">
            {/* Doctor Availability */}
            <div
              className="dashboard-card"
              role="button"
              tabIndex={0}
              onClick={() => navigate("/patient-doctor-availability")}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate("/patient-doctor-availability")
              }
            >
              <div className="card-icon">
                <CalendarDays size={56} />
              </div>
              <h3>Doctor Availability</h3>
              <p>Check which doctors are available on your preferred date.</p>
            </div>

            {/* Book Appointment */}
            <div
              className="dashboard-card"
              role="button"
              tabIndex={0}
              onClick={() => navigate("/book-appointment")}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate("/book-appointment")
              }
            >
              <div className="card-icon">
                <ClipboardList size={56} />
              </div>
              <h3>Book Appointment</h3>
              <p>Book a new appointment quickly with any available doctor.</p>
            </div>

            {/* Appointment Status */}
            <div
              className="dashboard-card"
              role="button"
              tabIndex={0}
              onClick={() => navigate("/appointment-status")}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate("/appointment-status")
              }
            >
              <div className="card-icon">
                <CheckCircle size={56} />
              </div>
              <h3>Appointment Confirmation</h3>
              <p>View your confirmed or rejected appointment details.</p>
            </div>

            {/* Download Prescription */}
            <div
              className="dashboard-card"
              role="button"
              tabIndex={0}
              onClick={() => navigate("/prescriptions")}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate("/prescriptions")
              }
            >
              <div className="card-icon">
                <FileDown size={56} />
              </div>
              <h3>Download Prescription</h3>
              <p>Access and download your past prescriptions securely.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
