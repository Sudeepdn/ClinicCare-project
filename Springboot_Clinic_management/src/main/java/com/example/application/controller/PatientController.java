package com.example.application.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.application.model.Patient;
import com.example.application.service.PatientService;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    private PatientService service;

    @GetMapping
    public List<Patient> getAllPatients() {
        return service.getAllPatients();
    }

    @GetMapping("/with-appointments")
    public List<Patient> getPatientsWithAppointments() {
        return service.getPatientsWithAppointments();
    }

    // ✅ All confirmed patients for a specific doctor
    @GetMapping("/by-doctor/{doctorId}")
    public List<Patient> getPatientsByDoctor(@PathVariable Long doctorId) {
        return service.getPatientsByDoctor(doctorId);
    }
}
