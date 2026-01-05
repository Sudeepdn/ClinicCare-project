import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./Layout/Layout";
import LoginPage from "./Components/Login/LoginPage";
import RegisterPage from "./Components/Auth/RegisterPage";
import HomePage from "./Pages/HomePage";
import NotFound from "./Pages/NotFound";

// 🧑‍💼 Admin Imports
import AdminDashboard from "./Components/Admin/AdminDashboard";
import DoctorList from "./Components/Admin/DoctorList";
import AppointmentList from "./Components/Admin/AppointmentList";
import DoctorAvailabilityForAdmin from "./Components/Admin/DoctorAvailabilityForAdmin";
import PatientVisitHistory from "./Components/Admin/PatientVisitHistory";
import AddDoctor from "./Components/Admin/AddDoctor";
import DoctorManagement from "./Components/Admin/DoctorManagement";

// 🧑‍⚕️ Doctor Imports
import DoctorDashboard from "./Components/Doctor/DoctorDashboard";
import DoctorAvailability from "./Components/Doctor/DoctorAvailability";
import PatientsList from "./Components/Doctor/PatientList";
import DoctorVisitHistory from "./Components/Doctor/DoctorVisitHistory";
import WritePrescription from "./Components/Doctor/WritePrescription";
import Appointments from "./Pages/Appointments";
import DoctorDailySchedule from "./Components/Doctor/DoctorDailySchedule";

// 👩‍🦰 Patient Imports
import PatientDashboard from "./Components/Patient/PatientDashboard";
import BookAppointment from "./Pages/BookAppointment";
import AppointmentConfirmation from "./Pages/AppointmentConfirmation";
import PatientPrescriptionPage from "./Components/Patient/PatientPrescriptionPage";
import DoctorAvailabilityForPatients from "./Components/Patient/DoctorAvailabilityForPatients";

// Auth Protection
import PrivateRoute from "./Components/Auth/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* 🏠 Public Routes */}
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />

        <Route
          path="/login"
          element={
            <Layout>
              <LoginPage />
            </Layout>
          }
        />

        <Route
          path="/register"
          element={
            <Layout>
              <RegisterPage />
            </Layout>
          }
        />

        {/* 👩‍🦰 Patient Routes */}
        <Route
          path="/patient-dashboard"
          element={
            <PrivateRoute roles={["PATIENT", "ADMIN"]}>
              <Layout>
                <PatientDashboard />
              </Layout>
            </PrivateRoute>
          }
        />
         <Route
          path="/patients"
          element={
            <PrivateRoute roles={["PATIENT", "ADMIN"]}>
              <Layout>
                <LoginPage />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/book-appointment"
          element={
            <PrivateRoute roles={["PATIENT"]}>
              <Layout>
                <BookAppointment />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/appointment-status"
          element={
            <PrivateRoute roles={["PATIENT", "ADMIN"]}>
              <Layout>
                <AppointmentConfirmation />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/prescriptions"
          element={
            <PrivateRoute roles={["PATIENT", "ADMIN"]}>
              <Layout>
                <PatientPrescriptionPage />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/patient-doctor-availability"
          element={
            <PrivateRoute roles={["PATIENT"]}>
              <Layout>
                <DoctorAvailabilityForPatients />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* 🧑‍⚕️ Doctor Routes */}
        <Route
          path="/doctor-dashboard"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <DoctorDashboard />
              </Layout>
            </PrivateRoute>
          }
        />
          <Route
          path="/doctors"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <DoctorDashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/doctor-availability"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <DoctorAvailability />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/daily-schedule"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <DoctorDailySchedule />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/patients-list"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <PatientsList />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/doctor-history"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <DoctorVisitHistory />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/write-prescription/:appointmentId"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <WritePrescription />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* 🧑‍💼 Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <AdminDashboard />
              </Layout>
            </PrivateRoute>
          }
        />
         <Route
          path="/admin"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <AdminDashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/doctor-list"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <DoctorList />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/appointment-list"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <AppointmentList />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin-doctor-availability"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <DoctorAvailabilityForAdmin />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/patient-history"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <Appointments />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/add-doctor"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <AddDoctor />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/doctor-management"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <Layout>
                <DoctorManagement />
              </Layout>
            </PrivateRoute>
          }
        />
           <Route
          path="/appointments"
          element={
            <PrivateRoute roles={["DOCTOR", "ADMIN"]}>
              <Layout>
                <Appointments />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* ❌ Fallback for undefined routes */}
        <Route
          path="*"
          element={
            <Layout>
              <NotFound />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
