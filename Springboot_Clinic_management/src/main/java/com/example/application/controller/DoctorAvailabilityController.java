package com.example.application.controller;

import com.example.application.model.Doctor;
import com.example.application.repository.AppointmentRepository;
import com.example.application.repository.DoctorRepository;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/availability")
public class DoctorAvailabilityController {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;

    public DoctorAvailabilityController(AppointmentRepository appointmentRepository,
                                        DoctorRepository doctorRepository) {
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
    }

    @GetMapping
    public List<Map<String, Object>> getAvailableDoctors(@RequestParam String date) {
        List<Long> bookedDoctorIds = appointmentRepository.findBookedDoctorIdsByDate(date);
        List<Doctor> allDoctors = doctorRepository.findAll();

        List<Doctor> availableDoctors = allDoctors.stream()
                .filter(doc -> !bookedDoctorIds.contains(doc.getId()))
                .toList();

        List<Map<String, Object>> result = new ArrayList<>();
        for (Doctor d : availableDoctors) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", d.getId());
            map.put("name", d.getName());
            map.put("specialization", d.getSpecialization());
            map.put("phone", d.getPhone());
            map.put("email", d.getEmail());
            result.add(map);
        }

        return result;
    }
}
