package com.example.application.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.application.model.DoctorDashboard;
import com.example.application.repository.DoctorDashboardRepository;

import java.util.List;

@Service
public class DoctorDashboardService {

    @Autowired
    private DoctorDashboardRepository repository;

    public List<DoctorDashboard> getAppointments(Long doctorId) {
        return repository.findByDoctorId(doctorId);
    }

    public DoctorDashboard updateStatus(Long id, String status) {
        DoctorDashboard appointment = repository.findById(id).orElseThrow();
        appointment.setStatus(status);
        return repository.save(appointment);
    }

    public DoctorDashboard addNotes(Long id, String notes) {
        DoctorDashboard appointment = repository.findById(id).orElseThrow();
        appointment.setNotes(notes);
        return repository.save(appointment);
    }
}
