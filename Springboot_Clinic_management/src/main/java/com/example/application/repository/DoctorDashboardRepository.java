package com.example.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.application.model.DoctorDashboard;

import java.util.List;

public interface DoctorDashboardRepository extends JpaRepository<DoctorDashboard, Long> {
    List<DoctorDashboard> findByDoctorId(Long doctorId);
}
