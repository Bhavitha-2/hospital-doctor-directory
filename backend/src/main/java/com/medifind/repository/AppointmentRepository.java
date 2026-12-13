package com.medifind.repository;

import com.medifind.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    List<Appointment> findByEmailContainingIgnoreCase(String email);

    List<Appointment> findByStatus(String status);

    List<Appointment> findByPatientNameContainingIgnoreCase(String name);

    List<Appointment> findByDoctorId(Long doctorId);
}
