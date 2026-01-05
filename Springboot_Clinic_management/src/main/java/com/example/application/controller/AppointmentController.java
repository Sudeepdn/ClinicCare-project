package com.example.application.controller;

import com.example.application.model.Appointment;
import com.example.application.model.Doctor;
import com.example.application.model.Patient;
import com.example.application.repository.AppointmentRepository;
import com.example.application.repository.DoctorRepository;
import com.example.application.repository.PatientRepository;
import com.example.application.security.JwtUtil;
import com.example.application.service.AppointmentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/patient/{patientId}")
    public List<Appointment> getAppointmentsByPatient(@PathVariable Long patientId) {
        return appointmentService.getAppointmentsByPatient(patientId);
    }

    @GetMapping("/patient/me/confirmed")

    public ResponseEntity<?> getMyConfirmedAppointments(
            @RequestHeader("Authorization") String authHeader) {

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(403).body("Missing or invalid token");
        }

        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        Patient patient = patientRepository.findByEmail(email);
        if (patient == null) {
            return ResponseEntity.status(404).body("Patient not found");
        }

        List<Appointment> appointments =
                appointmentRepository.findByPatientIdAndStatus(patient.getId(), "CONFIRMED");

        return ResponseEntity.ok(appointments);
    }


    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(
            @RequestBody Appointment appointment,
            @RequestHeader("Authorization") String authHeader) {

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(403).body("Missing token");
        }

        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        Appointment saved = appointmentService.bookAppointment(appointment, email);

        return ResponseEntity.ok(saved);
    }



    @PutMapping("/{id}/status")
    public Appointment updateAppointmentStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return appointmentService.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAppointment(@PathVariable Long id) {
        boolean deleted = appointmentService.deleteAppointmentById(id);
        if (deleted)
            return ResponseEntity.ok("Appointment deleted successfully.");
        else
            return ResponseEntity.status(404).body("Appointment not found.");
    }

    @GetMapping("/doctor/{doctorId}")
    public List<Appointment> getAppointmentsByDoctor(@PathVariable Long doctorId) {
        return appointmentService.getAppointmentsByDoctor(doctorId);
    }

    @GetMapping("/doctor/today")
    public List<Appointment> getAppointmentsForLoggedInDoctor(
            @RequestHeader("Authorization") String authHeader) {

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Missing or invalid token");
        }

        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        Doctor doctor = doctorRepository.findByEmail(email);
        if (doctor == null) {
            throw new RuntimeException("Doctor not found for email: " + email);
        }

        LocalDate today = LocalDate.now();

        List<Appointment> allAppointments = appointmentService.getAppointmentsByDoctor(doctor.getId());

        return allAppointments.stream()
                .filter(a -> {
                    try {
                        // Try default yyyy-MM-dd
                        LocalDate date = LocalDate.parse(a.getDate());
                        return date.equals(today);

                    } catch (Exception e1) {
                        try {
                            // Try dd-MM-yyyy
                            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");
                            LocalDate date = LocalDate.parse(a.getDate(), formatter);
                            return date.equals(today);

                        } catch (Exception e2) {
                            return false;
                        }
                    }
                })
                .toList();
    }

    // ✅ Get appointments by status
    @GetMapping("/status/{status}")
    public List<Appointment> getAppointmentsByStatus(@PathVariable String status) {
        return appointmentService.getAppointmentsByStatus(status.toUpperCase());
    }
    @GetMapping("/{id}")
    public ResponseEntity<?> getAppointmentById(@PathVariable Long id) {

        return appointmentRepository.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(404).body("Appointment not found"));
    }

}
