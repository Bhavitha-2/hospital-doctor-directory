package com.medifind.controller;

import com.medifind.entity.Doctor;
import com.medifind.service.DoctorService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:5173")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // Get all doctors
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    // Get doctor by ID
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctorById(@PathVariable Long id) {
        return doctorService.getDoctorById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add a doctor
    @PostMapping
    public ResponseEntity<Doctor> addDoctor(
            @Valid @RequestBody Doctor doctor) {
        return ResponseEntity.ok(doctorService.addDoctor(doctor));
    }

    // Update doctor
    @PutMapping("/{id}")
    public ResponseEntity<Doctor> updateDoctor(
            @PathVariable Long id,
            @Valid @RequestBody Doctor doctor) {
        return ResponseEntity.ok(
                doctorService.updateDoctor(id, doctor));
    }

    // Delete doctor
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        doctorService.deleteDoctor(id);
        return ResponseEntity.noContent().build();
    }

    // Search doctors by name
    @GetMapping("/search/name")
    public ResponseEntity<List<Doctor>> searchByName(
            @RequestParam String name) {
        return ResponseEntity.ok(doctorService.searchByName(name));
    }

    // Search doctors by specialization
    @GetMapping("/search/specialization")
    public ResponseEntity<List<Doctor>> searchBySpecialization(
            @RequestParam String specialization) {
        return ResponseEntity.ok(
                doctorService.searchBySpecialization(specialization));
    }

    // Search doctors by location
    @GetMapping("/search/location")
    public ResponseEntity<List<Doctor>> searchByLocation(
            @RequestParam String location) {
        return ResponseEntity.ok(
                doctorService.searchByLocation(location));
    }
}

