package com.example.application.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import com.example.application.model.Patient;
import com.example.application.repository.PatientRepository;

@Service
public class PatientService {

    @Autowired
    private PatientRepository repo;

    public List<Patient> getAllPatients() {
        return repo.findAll();
    }

    public List<Patient> getPatientsWithAppointments() {
        return repo.findPatientsWithAppointments();
    }

    public List<Patient> getPatientsByDoctor(Long doctorId) {
        return repo.findPatientsByDoctor(doctorId);
    }
}
