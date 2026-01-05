import React, { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";
import clinicLogo from "../../assets/clinic-logo.png";
import "./PatientPrescriptionPage.css";

function PatientPrescriptionPage() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const patientId = localStorage.getItem("patientId") || 1;

  // Load prescriptions
  useEffect(() => {
    fetch(`http://localhost:8080/api/prescriptions/patient/${patientId}`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch prescriptions");
        return res.json();
      })
      .then((data) => {
        setPrescriptions(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch(() => setError("❌ Failed to load prescriptions"))
      .finally(() => setLoading(false));
  }, [patientId]);

  // PDF GENERATOR
  const handleDownloadPDF = async (prescription) => {
    try {
      const doc = new jsPDF();

      // QR Code
      const link = `http://localhost:5173/prescription/${prescription.id}`;
      const qr = await QRCode.toDataURL(link);

      // Clinic Logo
      try {
        doc.addImage(clinicLogo, "PNG", 15, 10, 25, 25);
      } catch {}

      // QR Code Top Right
      try {
        doc.addImage(qr, "PNG", 160, 10, 35, 35);
      } catch {}

      // Header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.text("Clinic Care Life", 50, 25);

      doc.setFontSize(11);
      doc.text(
        "Clinic care life near Parvam, Chikkabanavar, Bangalore, India",
        50,
        32
      );
      doc.text("Phone: +91 89512 16787 | www.cliniccarelife.in", 50, 38);
      doc.line(15, 45, 195, 45);

      // Extract doctor/patient info safely
      const doctor = prescription.doctor ?? { name: "Unknown Doctor" };
      const patient = prescription.patient ?? { name: "Unknown Patient" };

      // Patient + Prescription Info
      doc.setFontSize(12);
      doc.text(`Doctor: ${doctor.name}`, 15, 55);
      doc.text(`Prescription ID: ${prescription.id}`, 15, 61);
      doc.text(`Date: ${prescription.date ?? "N/A"}`, 15, 67);
      doc.text(`Patient Name: ${patient.name}`, 15, 75);
      doc.text(
        `Gender: ${patient.gender ?? "N/A"} | Age: ${patient.age ?? "N/A"}`,
        15,
        81
      );
      doc.text(`Phone: ${patient.phone ?? "N/A"}`, 15, 87);

      // Table for diagnosis + medicines
      autoTable(doc, {
        startY: 95,
        head: [["Section", "Details"]],
        body: [
          ["Diagnosis", prescription.diagnosis ?? "Not specified"],
          ["Medicines", prescription.medicines ?? "Not provided"],
          [
            "Additional Notes",
            prescription.advice ?? "Follow the dosage and revisit if needed",
          ],
        ],
        theme: "striped",
        headStyles: { fillColor: [0, 74, 173] },
        bodyStyles: { fontSize: 11 },
        columnStyles: { 0: { cellWidth: 40 }, 1: { cellWidth: 140 } },
      });

      // Doctor Signature
      doc.text(
        "Doctor Signature: ____________________",
        130,
        doc.lastAutoTable.finalY + 15
      );

      // FOOTER (Centered Bottom)
      const pageHeight = doc.internal.pageSize.height;
      doc.setFontSize(10);
      doc.setTextColor(120);

      const footerText =
        "This is a system-generated prescription. For medical concerns, contact your doctor.";
      const footerWidth = doc.getTextWidth(footerText);

      doc.text(
        footerText,
        (doc.internal.pageSize.width - footerWidth) / 2,
        pageHeight - 20
      );

      const copyright = "© Clinic Care Life 2025";
      const copyrightWidth = doc.getTextWidth(copyright);

      doc.text(
        copyright,
        (doc.internal.pageSize.width - copyrightWidth) / 2,
        pageHeight - 12
      );

      // Save File
      doc.save(`Prescription_${prescription.id}.pdf`);
    } catch (error) {
      console.error("PDF ERROR:", error);
      alert("❌ Failed to generate PDF. Check console for details.");
    }
  };

  return (
    <div className="prescription-page">
      <h2 className="prescription-title">
        <span>💊</span> Your Prescriptions
      </h2>

      {loading ? (
        <p>Loading prescriptions...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : prescriptions.length === 0 ? (
        <p>No prescriptions found.</p>
      ) : (
        <div className="table-container">
          <table className="prescription-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Doctor</th>
                <th>Patient Name</th>
                <th>Phone</th>
                <th>Download</th>
              </tr>
            </thead>

            <tbody>
              {prescriptions.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.date}</td>
                  <td>{p.doctor?.name || "N/A"}</td>
                  <td>{p.patient?.name || "N/A"}</td>
                  <td>{p.patient?.phone || "N/A"}</td>

                  <td>
                    <button
                      className="btn-download"
                      onClick={() => handleDownloadPDF(p)}
                    >
                      📄 Download PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PatientPrescriptionPage;
