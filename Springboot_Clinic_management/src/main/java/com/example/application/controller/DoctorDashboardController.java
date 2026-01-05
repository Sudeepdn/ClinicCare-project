package com.example.application.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.application.model.DoctorDashboard;
import com.example.application.service.DoctorDashboardService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/doctor/dashboard")
public class DoctorDashboardController {

    @Autowired
    private DoctorDashboardService service;

    @GetMapping("/{doctorId}")
    public List<DoctorDashboard> getAppointments(@PathVariable Long doctorId) {
        return service.getAppointments(doctorId);
    }

    @PutMapping("/{id}/status")
    public DoctorDashboard updateStatus(@PathVariable Long id, @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    @PutMapping("/{id}/notes")
    public DoctorDashboard addNotes(@PathVariable Long id, @RequestParam String notes) {
        return service.addNotes(id, notes);
    }
}
