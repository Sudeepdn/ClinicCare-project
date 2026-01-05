package com.example.application.controller;

import com.example.application.model.Appointment;
import com.example.application.repository.AppointmentRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/patient-dashboard")
public class PatientDashboardController {

    private final AppointmentRepository appointmentRepository;

    public PatientDashboardController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // ✅ Get only confirmed appointments
    @GetMapping("/confirmed")
    public List<Appointment> getConfirmedAppointments() {
        return appointmentRepository.findByStatus("CONFIRMED");
    }
}
