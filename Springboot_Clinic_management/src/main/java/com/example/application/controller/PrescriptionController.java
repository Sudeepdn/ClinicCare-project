package com.example.application.controller;

import com.example.application.model.Prescription;
import com.example.application.repository.DoctorRepository;
import com.example.application.repository.PatientRepository;
import com.example.application.service.PrescriptionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = "http://localhost:5173")
public class PrescriptionController {

    @Autowired
    private PrescriptionService prescriptionService;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    // Get prescriptions by patient
    @GetMapping("/patient/{patientId}")
    public List<Prescription> getPrescriptionsByPatient(@PathVariable Long patientId) {
        return prescriptionService.getPrescriptionsByPatient(patientId);
    }

    // Get prescriptions by doctor
    @GetMapping("/doctor/{doctorId}")
    public List<Prescription> getPrescriptionsByDoctor(@PathVariable Long doctorId) {
        return prescriptionService.getPrescriptionsByDoctor(doctorId);
    }

    // Create prescription
    @PostMapping("/create")
    public Prescription createPrescription(@RequestBody Prescription prescription) {

        Long doctorId = prescription.getDoctor().getId();
        Long patientId = prescription.getPatient().getId();

        var doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        var patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        prescription.setDoctor(doctor);
        prescription.setPatient(patient);
        prescription.setDate(LocalDate.now());

        return prescriptionService.savePrescription(prescription);
    }

    // Download prescription PDF
    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadPrescription(@PathVariable Long id) {
        Prescription p = prescriptionService.getPrescriptionsByPatient(id)
                .stream().findFirst().orElse(null);

        if (p == null) return ResponseEntity.status(404).body(null);

        String content = "Prescription ID: " + p.getId() + "\n" +
                "Doctor: " + p.getDoctor().getName() + "\n" +
                "Patient: " + p.getPatient().getName() + "\n" +
                "Diagnosis: " + p.getDiagnosis() + "\n" +
                "Medicines: " + p.getMedicines();

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=prescription_" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(content.getBytes());
    }
}
