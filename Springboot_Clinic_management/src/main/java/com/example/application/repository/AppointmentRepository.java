package com.example.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.application.model.Appointment;

import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // ✅ Native SQL, works regardless of entity mapping
	@Query(
			  value = "SELECT DISTINCT doctor_id FROM appointment WHERE DATE(date) = :date",
			  nativeQuery = true
			)
			List<Long> findBookedDoctorIdsByDate(@Param("date") String date);
	List<Appointment> findByStatus(String status);
    List<Appointment> findByPatientIdAndStatus(Long patientId, String status);

    List<Appointment> findByDoctorId(Long doctorId);
	List<Appointment> findByPatientId(Long patientId);


}
